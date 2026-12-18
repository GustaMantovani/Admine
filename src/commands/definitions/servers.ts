import { z } from "zod";
import { GAME_TYPE_IDS } from "../../modules/servers";
import {
	type AnyCommandDefinition,
	defineCommand,
} from "../command-definition";

const TargetArgs = z.object({ server: z.string().optional() });

export const serverCommands: AnyCommandDefinition[] = [
	defineCommand({
		name: "server.create",
		description: "Create a server",
		args: z.object({
			name: z.string().optional(),
			type: z.enum(GAME_TYPE_IDS).optional(),
			version: z.string().optional(),
		}),
		requiredRole: "admin",
		http: { method: "POST", path: "/servers" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.list",
		aliases: ["ls"],
		description: "List servers",
		args: z.object({}),
		requiredRole: "member",
		http: { method: "GET", path: "/servers" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.info",
		description: "Show a server's details and ports",
		args: TargetArgs,
		requiredRole: "member",
		targetsServer: true,
		http: { method: "GET", path: "/servers/:server" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.status",
		description: "Show whether a server is on or off",
		args: TargetArgs,
		requiredRole: "member",
		targetsServer: true,
		http: { method: "GET", path: "/servers/:server/status" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.stats",
		aliases: ["resources"],
		description: "Show CPU, memory, players and state of a server",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "GET", path: "/servers/:server/stats" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.logs",
		description: "Show the server console (last N lines)",
		args: TargetArgs.extend({
			lines: z.coerce.number().int().positive().optional(),
		}),
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "GET", path: "/servers/:server/logs" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.start",
		aliases: ["on"],
		description: "Start the server",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/start" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.stop",
		aliases: ["off"],
		description: "Stop the server",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/stop" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.restart",
		description: "Restart the server",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/restart" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.kill",
		description: "Force-kill the server process",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/kill" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.eula",
		description: "Accept the EULA",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/eula" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.cmd",
		description: "Send a command to the server console",
		args: TargetArgs.extend({ command: z.string().min(1) }),
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/command" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.delete",
		description: "Delete the server",
		args: TargetArgs.extend({ removeFiles: z.boolean().default(false) }),
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "DELETE", path: "/servers/:server" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.delete-all",
		description: "Delete every server",
		args: z.object({ removeFiles: z.boolean().default(false) }),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.stop-all",
		description: "Stop every running server",
		args: z.object({}),
		requiredRole: "admin",
		http: { method: "POST", path: "/servers/stop-all" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.reconcile",
		description: "Compare the registry with the orchestrator",
		args: z.object({}),
		requiredRole: "admin",
		http: { method: "POST", path: "/servers/reconcile" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.adopt",
		description: "Import a server that exists only in the orchestrator",
		args: z.object({
			ref: z.string().min(1),
			name: z.string().min(1),
			type: z.enum(GAME_TYPE_IDS).optional(),
		}),
		requiredRole: "admin",
		http: { method: "POST", path: "/servers/adopt" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.forget",
		description: "Remove a missing server from the registry and free its ports",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		http: { method: "POST", path: "/servers/:server/forget" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.backup",
		description: "Start a backup of the server",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "backup",
		http: { method: "POST", path: "/servers/:server/backup" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.update",
		description: "Update the server executable",
		args: TargetArgs,
		requiredRole: "admin",
		targetsServer: true,
		requires: "update",
		http: { method: "POST", path: "/servers/:server/update" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "server.clone",
		description: "Create a copy of the server",
		args: TargetArgs.extend({ name: z.string().optional() }),
		requiredRole: "admin",
		targetsServer: true,
		requires: "clone",
		http: { method: "POST", path: "/servers/:server/clone" },
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
];
