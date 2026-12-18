import type { Network } from "./network";

export interface MemberControl {
	authorizeMember(memberId: string, token?: string): Promise<void>;
	removeMember(memberId: string): Promise<void>;
}

export function hasMemberControl(
	network: Network,
): network is Network & MemberControl {
	return network.capabilities.has("members");
}
