import type { OrchestratorCapability } from "../modules/servers";
import type { AnyCommandDefinition } from "./command-definition";
import { accessCommands } from "./definitions/access";
import { channelCommands } from "./definitions/channels";
import { fileCommands } from "./definitions/files";
import { networkCommands } from "./definitions/networks";
import { serverCommands } from "./definitions/servers";

export const COMMAND_DEFINITIONS: readonly AnyCommandDefinition[] = [
	...serverCommands,
	...fileCommands,
	...networkCommands,
	...accessCommands,
	...channelCommands,
];

export interface CommandCatalogView {
	get(nameOrAlias: string): AnyCommandDefinition | undefined;
	list(): AnyCommandDefinition[];
}

export class CommandCatalog implements CommandCatalogView {
	constructor(
		private readonly definitions: readonly AnyCommandDefinition[],
		private readonly capabilities: ReadonlySet<OrchestratorCapability>,
	) {}

	get(nameOrAlias: string): AnyCommandDefinition | undefined {
		throw new Error("Not implemented");
	}

	list(): AnyCommandDefinition[] {
		throw new Error("Not implemented");
	}
}
