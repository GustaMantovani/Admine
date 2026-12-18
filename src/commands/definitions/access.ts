import { z } from "zod";
import {
	type AnyCommandDefinition,
	defineCommand,
} from "../command-definition";

export const accessCommands: AnyCommandDefinition[] = [
	defineCommand({
		name: "admin.add",
		description: "Make a user an admin of this messenger instance",
		args: z.object({ userId: z.string().min(1) }),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "admin.remove",
		description: "Remove an admin of this messenger instance",
		args: z.object({ userId: z.string().min(1) }),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "admin.list",
		description: "List the admins of this messenger instance",
		args: z.object({}),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
];
