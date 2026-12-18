import type { NetworkId } from "../domain/network-definition";

export type HostState = {
	networkId: NetworkId;
	hostMemberId?: string;
	addresses: string[];
	updatedAt: string;
};

export interface HostStateRepository {
	get(networkId: NetworkId): Promise<HostState | undefined>;
	save(state: HostState): Promise<void>;
	deleteAllExcept(networkIds: readonly NetworkId[]): Promise<void>;
}
