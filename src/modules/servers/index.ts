import type { ModuleMigrations } from "../../platform/db/migration-runner";
import recordsMigration from "./migrations/001_records.sql" with {
	type: "text",
};
import craftyMigration from "./migrations/002_crafty.sql" with { type: "text" };

export const serversMigrations: ModuleMigrations = {
	module: "servers",
	migrations: [recordsMigration, craftyMigration],
};

export {
	CraftyApiClient,
	CraftyApiError,
} from "./adapters/crafty/crafty-api-client";
export {
	type CraftyAuthProvider,
	CraftyAuthTokenRepository,
	ManagedCraftyAuthProvider,
	resolveCraftyCredentials,
	StaticCraftyAuthProvider,
} from "./adapters/crafty/crafty-auth";
export { ensureCraftyInfra } from "./adapters/crafty/crafty-infra";
export { CraftyRconRepository } from "./adapters/crafty/crafty-rcon-repository";
export { CraftyServerOrchestrator } from "./adapters/crafty/crafty-server-orchestrator";
export {
	CRAFTY_WEBHOOK_PATH,
	type CraftyWebhookRouteOptions,
	craftyWebhookRoute,
} from "./adapters/crafty/crafty-webhook-route";
export { SqlitePortReservationRepository } from "./adapters/sqlite/sqlite-port-reservation-repository";
export { SqliteServerRepository } from "./adapters/sqlite/sqlite-server-repository";

export { GameTypeRegistry } from "./application/game-type-registry";
export { PortAllocator } from "./application/port-allocator";
export {
	type AdoptServerInput,
	Reconciliation,
	type ReconciliationReport,
} from "./application/reconciliation";
export { ServerRegistry } from "./application/server-registry";
export {
	type CloneServerInput,
	type CreateServerInput,
	type PortRangeOverrides,
	ServersService,
} from "./application/servers-service";

export {
	type ServersConfig,
	ServersConfigSchema,
	toTypeDefaults,
} from "./config";

export * from "./domain/errors";
export type * from "./domain/events";
export type * from "./domain/game-server";
export { SERVER_STATES } from "./domain/game-server";
export { BedrockGame } from "./domain/game-types/bedrock-game";
export {
	GAME_TYPE_IDS,
	type GameType,
	type GameTypeId,
} from "./domain/game-types/game-type";
export { HytaleGame } from "./domain/game-types/hytale-game";
export { JavaGame } from "./domain/game-types/java-game";
export type * from "./domain/port-purpose";
export {
	SERVER_STATUS_CHANGE_KINDS,
	type ServerStatusChange,
	type ServerStatusChangeKind,
} from "./domain/server-status-change";
export type {
	OrchestratorCapability,
	OrchestratorRef,
	OrchestratorServerSummary,
} from "./ports/server-orchestrator";
