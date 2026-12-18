export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type RouteHandler = (
	request: Request,
	params: Record<string, string>,
) => Promise<Response>;

export interface RouteContribution {
	readonly method: HttpMethod;
	readonly path: string;
	readonly handler: RouteHandler;
}
