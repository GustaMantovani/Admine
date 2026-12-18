import type { NetworkId, NetworkKind } from "./network-definition";

export type NetworkHostAddressesChanged = {
	type: "network.hostAddressesChanged";
	networkId: NetworkId;
	kind: NetworkKind;
	previous: string[];
	current: string[];
	at: string;
};

export type NetworkEvent = NetworkHostAddressesChanged;

export type NetworkEventType = NetworkEvent["type"];
