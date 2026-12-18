import type { LanNetworkConfig } from "../../config";
import type { NetworkDefinition } from "../../domain/network-definition";
import type { NetworkJoinInfo } from "../../domain/network-join-info";
import type { Network, NetworkCapability } from "../../ports/network";

export class LanNetwork implements Network {
	readonly capabilities: ReadonlySet<NetworkCapability> = new Set();

	constructor(
		readonly definition: NetworkDefinition,
		private readonly config: LanNetworkConfig,
	) {}

	async joinInfo(): Promise<NetworkJoinInfo> {
		throw new Error("Not implemented");
	}

	async hostAddresses(): Promise<string[]> {
		throw new Error("Not implemented");
	}

	async ensureHostMembership(): Promise<void> {
		throw new Error("Not implemented");
	}
}
