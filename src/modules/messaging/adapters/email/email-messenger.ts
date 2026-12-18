import type { OutboundMessage } from "../../../../commands";
import type {
	AdminRepository,
	ConversationRef,
	SourceId,
} from "../../../access";
import type { EmailMessengerConfig } from "../../config";
import type { MessengerCapabilities } from "../../domain/messenger-instance";
import type { Messenger, MessengerContext } from "../../ports/messenger";

export class EmailMessenger implements Messenger {
	readonly kind = "email";
	readonly capabilities: MessengerCapabilities = {
		richText: true,
		attachments: true,
		nativeCommands: false,
		autocomplete: false,
	};
	readonly instanceId: SourceId;

	constructor(
		private readonly config: EmailMessengerConfig,
		private readonly admins: AdminRepository,
	) {
		this.instanceId = config.id;
	}

	async start(ctx: MessengerContext): Promise<void> {
		throw new Error("Not implemented");
	}

	async stop(): Promise<void> {
		throw new Error("Not implemented");
	}

	async send(to: ConversationRef, message: OutboundMessage): Promise<void> {
		throw new Error("Not implemented");
	}

	adminRepository(): AdminRepository {
		throw new Error("Not implemented");
	}
}
