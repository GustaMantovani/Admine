import { z } from "zod";
import {
	type AnyCommandDefinition,
	defineCommand,
} from "../command-definition";

export const channelCommands: AnyCommandDefinition[] = [
	defineCommand({
		name: "channel.add",
		description: "Authorize this conversation for members and broadcasts",
		args: z.object({}),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "channel.remove",
		description: "Remove the authorization of a conversation",
		args: z.object({ conversationId: z.string().optional() }),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
	defineCommand({
		name: "channel.list",
		description: "List the authorized conversations of this messenger instance",
		args: z.object({}),
		requiredRole: "admin",
		async handler(ctx, args) {
			throw new Error("Not implemented");
		},
	}),
];
