import type { NetworkId } from "../domain/network-definition";
import type { MemberControl } from "../ports/member-control";
import type { Network } from "../ports/network";

export class NetworkRegistry {
	constructor(private readonly networks: readonly Network[]) {}

	get(id: NetworkId): Network {
		throw new Error("Not implemented");
	}

	list(): Network[] {
		throw new Error("Not implemented");
	}

	withMemberControl(id?: NetworkId): Network & MemberControl {
		throw new Error("Not implemented");
	}
}
