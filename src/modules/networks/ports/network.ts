import type { NetworkDefinition } from "../domain/network-definition";
import type { NetworkJoinInfo } from "../domain/network-join-info";

export type NetworkCapability = "members";

export interface Network {
	readonly definition: NetworkDefinition;
	readonly capabilities: ReadonlySet<NetworkCapability>;
	joinInfo(): Promise<NetworkJoinInfo>;
	hostAddresses(): Promise<string[]>;
	ensureHostMembership(): Promise<void>;
}
