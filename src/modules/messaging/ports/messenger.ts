import type {
	CommandCatalogView,
	CommandDispatcher,
	OutboundMessage,
} from "../../../commands";
import type { Logger } from "../../../platform/logger";
import type { AdminRepository, ConversationRef, SourceId } from "../../access";
import type {
	MessengerCapabilities,
	MessengerKind,
} from "../domain/messenger-instance";

export type MessengerContext = {
	dispatcher: Pick<CommandDispatcher, "dispatch">;
	catalog: CommandCatalogView;
	logger: Logger;
};

export interface Messenger {
	readonly instanceId: SourceId;
	readonly kind: MessengerKind;
	readonly capabilities: MessengerCapabilities;
	start(ctx: MessengerContext): Promise<void>;
	stop(): Promise<void>;
	send(to: ConversationRef, message: OutboundMessage): Promise<void>;
	adminRepository(): AdminRepository;
}
