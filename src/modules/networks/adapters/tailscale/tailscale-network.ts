import type { TailscaleNetworkConfig } from "../../config";
import type { NetworkDefinition } from "../../domain/network-definition";
import type { NetworkJoinInfo } from "../../domain/network-join-info";
import type { MemberControl } from "../../ports/member-control";
import type { Network, NetworkCapability } from "../../ports/network";

export class TailscaleNetwork implements Network, MemberControl {
	readonly capabilities: ReadonlySet<NetworkCapability> = new Set(["members"]);

	constructor(
		readonly definition: NetworkDefinition,
		private readonly config: TailscaleNetworkConfig,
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

	async authorizeMember(memberId: string, token?: string): Promise<void> {
		throw new Error("Not implemented");
	}

	async removeMember(memberId: string): Promise<void> {
		throw new Error("Not implemented");
	}
}
