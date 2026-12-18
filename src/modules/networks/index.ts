import type { ModuleMigrations } from "../../platform/db/migration-runner";
import hostStateMigration from "./migrations/001_host_state.sql" with {
	type: "text",
};

export const networksMigrations: ModuleMigrations = {
	module: "networks",
	migrations: [hostStateMigration],
};

export { LanNetwork } from "./adapters/lan/lan-network";
export { PublicNetwork } from "./adapters/public/public-network";
export { SqliteHostStateRepository } from "./adapters/sqlite/sqlite-host-state-repository";
export { TailscaleNetwork } from "./adapters/tailscale/tailscale-network";
export { ZerotierNetwork } from "./adapters/zerotier/zerotier-network";

export {
	HostAddressWatcher,
	type HostAddressWatcherOptions,
} from "./application/host-address-watcher";
export { NetworkRegistry } from "./application/network-registry";
export {
	type NetworkInfo,
	NetworksService,
} from "./application/networks-service";

export {
	type NetworkConfig,
	NetworksConfigSchema,
	type NetworksDefaultsConfig,
	NetworksDefaultsConfigSchema,
} from "./config";

export * from "./domain/errors";
export type * from "./domain/events";
export type { HostAddresses } from "./domain/host-addresses";
export {
	NETWORK_KINDS,
	type NetworkDefinition,
	type NetworkId,
	type NetworkKind,
} from "./domain/network-definition";
export type { NetworkJoinInfo } from "./domain/network-join-info";

export type { MemberControl } from "./ports/member-control";
export type { Network, NetworkCapability } from "./ports/network";
