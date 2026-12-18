import type { EventPublisher } from "../../../platform/events/event-bus";
import type { Logger } from "../../../platform/logger";
import type { NetworkEvent } from "../domain/events";
import type { HostAddresses } from "../domain/host-addresses";
import type {
	NetworkDefinition,
	NetworkId,
} from "../domain/network-definition";
import type { NetworkJoinInfo } from "../domain/network-join-info";
import type { HostStateRepository } from "../ports/host-state-repository";
import type { NetworkRegistry } from "./network-registry";

export type NetworkInfo = {
	definition: NetworkDefinition;
	join: NetworkJoinInfo;
	addresses: string[];
};

export class NetworksService {
	constructor(
		private readonly registry: NetworkRegistry,
		private readonly hostState: HostStateRepository,
		private readonly events: EventPublisher<NetworkEvent>,
		private readonly logger: Logger,
	) {}

	list(): NetworkDefinition[] {
		throw new Error("Not implemented");
	}

	async info(networkId: NetworkId): Promise<NetworkInfo> {
		throw new Error("Not implemented");
	}

	async addressesByNetwork(): Promise<HostAddresses[]> {
		throw new Error("Not implemented");
	}

	async authorizeMember(
		networkId: NetworkId | undefined,
		memberId: string,
		token?: string,
	): Promise<void> {
		throw new Error("Not implemented");
	}

	async removeMember(
		networkId: NetworkId | undefined,
		memberId: string,
	): Promise<void> {
		throw new Error("Not implemented");
	}

	async hostAddressesObserved(
		networkId: NetworkId,
		addresses: string[],
	): Promise<void> {
		throw new Error("Not implemented");
	}

	async forgetRemovedNetworks(): Promise<void> {
		throw new Error("Not implemented");
	}
}
