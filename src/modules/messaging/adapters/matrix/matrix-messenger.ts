import type { OutboundMessage } from "../../../../commands";
import type {
	AdminRepository,
	ConversationRef,
	SourceId,
} from "../../../access";
import type { MatrixMessengerConfig } from "../../config";
import type { MessengerCapabilities } from "../../domain/messenger-instance";
import type { Messenger, MessengerContext } from "../../ports/messenger";

export class MatrixMessenger implements Messenger {
	readonly kind = "matrix";
	readonly capabilities: MessengerCapabilities = {
		richText: true,
		attachments: true,
		nativeCommands: false,
		autocomplete: false,
	};
	readonly instanceId: SourceId;

	constructor(
		private readonly config: MatrixMessengerConfig,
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
