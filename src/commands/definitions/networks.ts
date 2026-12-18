import { z } from "zod";
import {
	type AnyCommandDefinition,
	defineCommand,
} from "../command-definition";

const NetworkArgs = z.object({ network: z.string().optional() });

export const networkCommands: AnyCommandDefinition[] = [
	defineCommand({
		name: "network.list",
		description: "List the networks players can use to reach the host",
		args: z.object({}),
		requiredRole: "member",
		http: { method: "GET", path: "/networks" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "network.info",
		description: "Show how to join a network and the host's addresses in it",
		args: NetworkArgs,
		requiredRole: "member",
		http: { method: "GET", path: "/networks/:network" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "network.auth",
		description: "Authorize a member in a network",
		args: NetworkArgs.extend({
			memberId: z.string().min(1),
			token: z.string().optional(),
		}),
		requiredRole: "member",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "network.remove-member",
		description: "Remove a member from a network",
		args: NetworkArgs.extend({ memberId: z.string().min(1) }),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.ips",
		description: "Show the addresses of the servers, grouped by network",
		args: z.object({ server: z.string().optional() }),
		requiredRole: "member",
		http: { method: "GET", path: "/servers/ips" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
];
