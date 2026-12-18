import type { OutboundMessage } from "../../../commands";
import type {
	EventSubscriber,
	Unsubscribe,
} from "../../../platform/events/event-bus";
import type { Logger } from "../../../platform/logger";
import type { AuthorizationService } from "../../access";
import type { NetworkEvent } from "../../networks";
import type { ServerEvent } from "../../servers";
import type { MessengerRegistry } from "./messenger-registry";

export type BroadcastEvent = ServerEvent | NetworkEvent;

export class BroadcastService {
	constructor(
		private readonly events: EventSubscriber<BroadcastEvent>,
		private readonly authorization: AuthorizationService,
		private readonly messengers: MessengerRegistry,
		private readonly logger: Logger,
	) {}

	start(): Unsubscribe {
		throw new Error("Not implemented");
	}

	private async announce(event: BroadcastEvent): Promise<void> {
		throw new Error("Not implemented");
	}

	private format(event: BroadcastEvent): OutboundMessage {
		throw new Error("Not implemented");
	}
}
