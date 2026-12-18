export const NETWORK_KINDS = [
	"zerotier",
	"tailscale",
	"public",
	"lan",
] as const;
export type NetworkKind = (typeof NETWORK_KINDS)[number];

export type NetworkId = string;

export type NetworkDefinition = {
	id: NetworkId;
	kind: NetworkKind;
	displayName: string;
};
