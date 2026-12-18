import type { SourceId } from "./source-id";

export type Principal = {
	source: SourceId;
	externalId: string;
	displayName?: string;
};
