import type { OutboundMessage } from "../../../commands";
import type { Logger } from "../../../platform/logger";
import type {
	AuthorizationService,
	ChannelRepository,
	ConversationRef,
	SourceId,
} from "../../access";
import type { Messenger, MessengerContext } from "../ports/messenger";

export type MessengerEntry = {
	messenger: Messenger;
	channels: ChannelRepository;
};

export class MessengerRegistry {
	constructor(
		private readonly entries: readonly MessengerEntry[],
		private readonly authorization: AuthorizationService,
		private readonly logger: Logger,
	) {}

	registerSources(): void {
		throw new Error("Not implemented");
	}

	get(instanceId: SourceId): Messenger {
		throw new Error("Not implemented");
	}

	list(): Messenger[] {
		throw new Error("Not implemented");
	}

	async startAll(ctx: MessengerContext): Promise<void> {
		throw new Error("Not implemented");
	}

	async stopAll(): Promise<void> {
		throw new Error("Not implemented");
	}

	async send(to: ConversationRef, message: OutboundMessage): Promise<void> {
		throw new Error("Not implemented");
	}

	async broadcast(
		to: readonly ConversationRef[],
		message: OutboundMessage,
	): Promise<void> {
		throw new Error("Not implemented");
	}
}
