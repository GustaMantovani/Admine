import type { RouteContribution } from "../../../../platform/http/route-contribution";
import type { ServerStatusChange } from "../../domain/server-status-change";
import type { CraftyWebhookEvent } from "./crafty-config";

export const CRAFTY_WEBHOOK_PATH = "/hooks/crafty/:secret";

export type CraftyWebhookRouteOptions = {
	secret: string | undefined;
	notify: (change: ServerStatusChange) => void;
};

export function toServerStatusChange(
	orchestratorRef: string,
	event: CraftyWebhookEvent,
): ServerStatusChange | undefined {
	throw new Error("Not implemented");
}

export function craftyWebhookRoute(
	options: CraftyWebhookRouteOptions,
): RouteContribution {
	return {
		method: "POST",
		path: CRAFTY_WEBHOOK_PATH,
		handler: async (request, params) => {
			throw new Error("Not implemented");
		},
	};
}
