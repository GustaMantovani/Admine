import type { Database } from "bun:sqlite";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import {
	adjectives,
	animals,
	uniqueNamesGenerator,
} from "unique-names-generator";
import { z } from "zod";
import {
	COMMAND_DEFINITIONS,
	CommandCatalog,
	CommandDispatcher,
} from "../commands";
import { LibRconClient } from "../lib/rcon";
import {
	AccessRegistry,
	AuthorizationService,
	accessMigrations,
	CLI_SOURCE,
	HTTP_SOURCE,
	LocalTrustAdminRepository,
	SqliteAdminRepository,
	SqliteChannelRepository,
	TokenAdminRepository,
} from "../modules/access";
import {
	BroadcastService,
	DiscordMessenger,
	EmailMessenger,
	MatrixMessenger,
	type MessengerConfig,
	type MessengerEntry,
	MessengerRegistry,
	MessengersConfigSchema,
	SlackMessenger,
	TelegramMessenger,
	WhatsappMessenger,
} from "../modules/messaging";
import {
	HostAddressWatcher,
	LanNetwork,
	type Network,
	type NetworkConfig,
	type NetworkEvent,
	NetworkRegistry,
	NetworksConfigSchema,
	NetworksDefaultsConfigSchema,
	NetworksService,
	networksMigrations,
	PublicNetwork,
	SqliteHostStateRepository,
	TailscaleNetwork,
	ZerotierNetwork,
} from "../modules/networks";
import {
	BedrockGame,
	CraftyApiClient,
	type CraftyAuthProvider,
	CraftyAuthTokenRepository,
	CraftyRconRepository,
	CraftyServerOrchestrator,
	craftyWebhookRoute,
	ensureCraftyInfra,
	GameTypeRegistry,
	HytaleGame,
	JavaGame,
	ManagedCraftyAuthProvider,
	PortAllocator,
	Reconciliation,
	resolveCraftyCredentials,
	type ServerEvent,
	ServerRegistry,
	ServersConfigSchema,
	ServersService,
	SqlitePortReservationRepository,
	SqliteServerRepository,
	StaticCraftyAuthProvider,
	serversMigrations,
	toTypeDefaults,
} from "../modules/servers";
import { loadConfigFile } from "../platform/config";
import { openDatabase } from "../platform/db/database";
import type { ModuleMigrations } from "../platform/db/migration-runner";
import { type EventBus, InMemoryEventBus } from "../platform/events/event-bus";
import type { RouteContribution } from "../platform/http/route-contribution";
import {
	ConsoleLogger,
	type Logger,
	LoggingConfigSchema,
} from "../platform/logger";
import { HttpConfigSchema } from "./http/config";

export const DEFAULT_CONFIG_PATH = "./config/admine.toml";

export const MIGRATIONS: readonly ModuleMigrations[] = [
	serversMigrations,
	accessMigrations,
	networksMigrations,
];

const AppConfigSchema = z.object({
	dataDir: z.string().default(".data"),
	logging: LoggingConfigSchema.prefault({}),
	http: HttpConfigSchema,
	servers: ServersConfigSchema.prefault({}),
	networks: NetworksConfigSchema,
	networksDefaults: NetworksDefaultsConfigSchema,
	messengers: MessengersConfigSchema,
});

export type AppConfig = z.infer<typeof AppConfigSchema>;

export type AppEvent = ServerEvent | NetworkEvent;

export type App = {
	config: AppConfig;
	db: Database;
	logger: Logger;
	events: EventBus<AppEvent>;
	servers: ServersService;
	networks: NetworksService;
	watchers: HostAddressWatcher[];
	authorization: AuthorizationService;
	messengers: MessengerRegistry;
	broadcast: BroadcastService;
	catalog: CommandCatalog;
	dispatcher: CommandDispatcher;
	routes: RouteContribution[];
	seedAccess: () => Promise<void>;
};

export async function buildApp(configPath = DEFAULT_CONFIG_PATH): Promise<App> {
	const config = AppConfigSchema.parse(await loadConfigFile(configPath));

	await mkdir(config.dataDir, { recursive: true });
	const db = openDatabase(path.join(config.dataDir, "admine.sqlite"));
	const logger = new ConsoleLogger(config.logging);
	const events = new InMemoryEventBus<AppEvent>(logger);

	const crafty = config.servers.orchestrator;
	let auth: CraftyAuthProvider;
	if (crafty.deployment.type === "managed") {
		await ensureCraftyInfra(crafty.deployment);
		auth = new ManagedCraftyAuthProvider(
			crafty.apiBaseUrl,
			await resolveCraftyCredentials(
				crafty.deployment,
				path.join(config.dataDir, "crafty/config/default-creds.txt"),
			),
			new CraftyAuthTokenRepository(db),
		);
	} else {
		auth = new StaticCraftyAuthProvider(crafty.deployment);
	}
	const orchestrator = new CraftyServerOrchestrator(
		new CraftyApiClient(crafty.apiBaseUrl, auth),
		crafty,
		new CraftyRconRepository(db),
		new LibRconClient(),
	);

	const gameTypes = new GameTypeRegistry([
		new JavaGame(),
		new BedrockGame(),
		new HytaleGame(),
	]);
	const serverRegistry = new ServerRegistry(new SqliteServerRepository(db));
	const portAllocator = new PortAllocator(
		new SqlitePortReservationRepository(db),
	);

	const servers = new ServersService(
		orchestrator,
		serverRegistry,
		portAllocator,
		gameTypes,
		{
			...toTypeDefaults(config.servers.defaults),
			type: config.servers.defaults.type,
		},
		config.servers.ports,
		() =>
			uniqueNamesGenerator({
				dictionaries: [adjectives, animals],
				separator: "-",
				length: 2,
			}),
		new Reconciliation(orchestrator, serverRegistry, portAllocator),
		events,
	);

	const networkList = config.networks.map(createNetwork);
	const networks = new NetworksService(
		new NetworkRegistry(networkList),
		new SqliteHostStateRepository(db),
		events,
		logger.child("networks"),
	);
	const watchers = config.networks.map(
		(networkConfig, index) =>
			new HostAddressWatcher(
				networkList[index] as Network,
				networks,
				{
					pollIntervalMs:
						networkConfig.pollIntervalMs ??
						config.networksDefaults.pollIntervalMs,
					retry: config.networksDefaults.retry,
				},
				logger.child(`networks.${networkConfig.id}`),
			),
	);

	const authorization = new AuthorizationService(
		new AccessRegistry(
			new Map([
				[CLI_SOURCE, { admins: new LocalTrustAdminRepository() }],
				[
					HTTP_SOURCE,
					{
						admins: new TokenAdminRepository(
							config.http.tokens.map((token) => token.name),
						),
					},
				],
			]),
		),
	);

	const seeders: (() => Promise<void>)[] = [];
	const messengerEntries = config.messengers.map((messengerConfig) =>
		createMessenger(messengerConfig, db, seeders),
	);
	const messengers = new MessengerRegistry(
		messengerEntries,
		authorization,
		logger.child("messaging"),
	);
	const broadcast = new BroadcastService(
		events,
		authorization,
		messengers,
		logger.child("broadcast"),
	);

	const catalog = new CommandCatalog(
		COMMAND_DEFINITIONS,
		orchestrator.capabilities,
	);
	const dispatcher = new CommandDispatcher(
		catalog,
		{ servers, networks, access: authorization },
		logger.child("commands"),
	);

	const routes = [
		craftyWebhookRoute({
			secret: crafty.webhooks.secret,
			notify: (change) => orchestrator.notifyStatusChange(change),
		}),
	];

	return {
		config,
		db,
		logger,
		events,
		servers,
		networks,
		watchers,
		authorization,
		messengers,
		broadcast,
		catalog,
		dispatcher,
		routes,
		seedAccess: async () => {
			for (const seed of seeders) await seed();
		},
	};
}

function createNetwork(config: NetworkConfig): Network {
	const definition = {
		id: config.id,
		kind: config.kind,
		displayName: config.displayName ?? config.id,
	};
	switch (config.kind) {
		case "zerotier":
			return new ZerotierNetwork(definition, config);
		case "tailscale":
			return new TailscaleNetwork(definition, config);
		case "public":
			return new PublicNetwork(definition, config);
		case "lan":
			return new LanNetwork(definition, config);
	}
}

function createMessenger(
	config: MessengerConfig,
	db: Database,
	seeders: (() => Promise<void>)[],
): MessengerEntry {
	const admins = new SqliteAdminRepository(db, config.id);
	const channels = new SqliteChannelRepository(db, config.id);
	const adminsConfig = config.admins;
	if (adminsConfig.mode === "stored")
		seeders.push(() => admins.seed(adminsConfig.bootstrap));
	seeders.push(() => channels.seed(config.channels.bootstrap));

	switch (config.kind) {
		case "discord":
			return { messenger: new DiscordMessenger(config, admins), channels };
		case "telegram":
			return { messenger: new TelegramMessenger(config, admins), channels };
		case "email":
			return { messenger: new EmailMessenger(config, admins), channels };
		case "matrix":
			return { messenger: new MatrixMessenger(config, admins), channels };
		case "slack":
			return { messenger: new SlackMessenger(config, admins), channels };
		case "whatsapp":
			return { messenger: new WhatsappMessenger(config, admins), channels };
	}
}
