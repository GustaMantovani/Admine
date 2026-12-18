import type { Hono } from "hono";
import type { CommandCatalogView, CommandDispatcher } from "../../commands";
import type { RouteContribution } from "../../platform/http/route-contribution";
import type { Logger } from "../../platform/logger";
import type { HttpConfig } from "./config";

export type HttpAppDeps = {
	dispatcher: Pick<CommandDispatcher, "dispatch">;
	catalog: CommandCatalogView;
	routes: readonly RouteContribution[];
	tokens: HttpConfig["tokens"];
	logger: Logger;
};

export type HttpServer = ReturnType<typeof Bun.serve>;

export function createHttpApp(deps: HttpAppDeps): Hono {
	throw new Error("Not implemented");
}

export function startHttpServer(app: Hono, listen: string): HttpServer {
	throw new Error("Not implemented");
}
