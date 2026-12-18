import type { z } from "zod";
import type {
	AuthorizationService,
	ConversationRef,
	Principal,
	Role,
} from "../modules/access";
import type { NetworksService } from "../modules/networks";
import type {
	OrchestratorCapability,
	ServersService,
} from "../modules/servers";
import type { InboundAttachment, OutboundMessage } from "./contract";

export type CommandServices = {
	servers: ServersService;
	networks: NetworksService;
	access: AuthorizationService;
};

export type CommandContext = {
	principal: Principal;
	conversation?: ConversationRef;
	attachments: InboundAttachment[];
	server?: string;
	services: CommandServices;
};

export type CommandHttpRoute = {
	method: "GET" | "POST" | "DELETE";
	path: string;
};

export interface CommandDefinition<A> {
	readonly name: string;
	readonly aliases?: readonly string[];
	readonly description: string;
	readonly args: z.ZodType<A>;
	readonly requiredRole: Role;
	readonly targetsServer?: boolean;
	readonly requires?: OrchestratorCapability;
	readonly http?: CommandHttpRoute;
	handler(ctx: CommandContext, args: A): Promise<OutboundMessage>;
}

export type AnyCommandDefinition = CommandDefinition<unknown>;

export function defineCommand<A>(
	definition: CommandDefinition<A>,
): CommandDefinition<A> {
	return definition;
}
