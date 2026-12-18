import { z } from "zod";

const NetworkIdSchema = z
	.string()
	.regex(
		/^[a-z0-9]+(-[a-z0-9]+)*$/,
		"use lowercase letters, numbers and hyphens",
	);

const NetworkBaseSchema = {
	id: NetworkIdSchema,
	displayName: z.string().optional(),
	pollIntervalMs: z.number().int().positive().optional(),
};

const ZerotierNetworkSchema = z.object({
	...NetworkBaseSchema,
	kind: z.literal("zerotier"),
	networkId: z.string(),
	apiToken: z.string(),
	apiBaseUrl: z.url().default("https://api.zerotier.com/api/v1"),
});

const TailscaleNetworkSchema = z.object({
	...NetworkBaseSchema,
	kind: z.literal("tailscale"),
	tailnet: z.string(),
	apiKey: z.string(),
	apiBaseUrl: z.url().default("https://api.tailscale.com/api/v2"),
});

const PublicNetworkSchema = z.object({
	...NetworkBaseSchema,
	kind: z.literal("public"),
	ipLookupUrl: z.url().default("https://api.ipify.org"),
});

const LanNetworkSchema = z.object({
	...NetworkBaseSchema,
	kind: z.literal("lan"),
	interfaces: z.array(z.string()).optional(),
});

export const NetworkConfigSchema = z.discriminatedUnion("kind", [
	ZerotierNetworkSchema,
	TailscaleNetworkSchema,
	PublicNetworkSchema,
	LanNetworkSchema,
]);

export const NetworksConfigSchema = z
	.array(NetworkConfigSchema)
	.default([])
	.refine(
		(networks) =>
			new Set(networks.map((network) => network.id)).size === networks.length,
		"network ids must be unique",
	);

export const NetworksDefaultsConfigSchema = z
	.object({
		pollIntervalMs: z.number().int().positive().default(60_000),
		retry: z
			.object({
				attempts: z.number().int().positive().default(10),
				delayMs: z.number().int().positive().default(5_000),
			})
			.prefault({}),
	})
	.prefault({});

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>;
export type ZerotierNetworkConfig = z.infer<typeof ZerotierNetworkSchema>;
export type TailscaleNetworkConfig = z.infer<typeof TailscaleNetworkSchema>;
export type PublicNetworkConfig = z.infer<typeof PublicNetworkSchema>;
export type LanNetworkConfig = z.infer<typeof LanNetworkSchema>;
export type NetworksConfig = z.infer<typeof NetworksConfigSchema>;
export type NetworksDefaultsConfig = z.infer<
	typeof NetworksDefaultsConfigSchema
>;
