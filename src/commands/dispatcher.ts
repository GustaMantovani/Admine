import type { Logger } from "../platform/logger";
import type { CommandCatalogView } from "./catalog";
import type {
	AnyCommandDefinition,
	CommandServices,
} from "./command-definition";
import type { InboundCommand, OutboundMessage } from "./contract";

export class CommandDispatcher {
	constructor(
		private readonly catalog: CommandCatalogView,
		private readonly services: CommandServices,
		private readonly logger: Logger,
	) {}

	async dispatch(command: InboundCommand): Promise<OutboundMessage> {
		throw new Error("Not implemented");
	}

	private async resolveServer(
		definition: AnyCommandDefinition,
		requested: string | undefined,
	): Promise<string | undefined> {
		throw new Error("Not implemented");
	}

	private toErrorMessage(error: unknown): OutboundMessage {
		throw new Error("Not implemented");
	}
}
