import type { NetworkDefinition } from "./network-definition";

export type NetworkJoinInfo = {
	network: NetworkDefinition;
	instructions: string;
	joinId?: string;
	url?: string;
};
