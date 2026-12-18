export { DiscordMessenger } from "./adapters/discord/discord-messenger";
export { DiscordRoleAdminRepository } from "./adapters/discord/discord-role-admin-repository";
export { EmailMessenger } from "./adapters/email/email-messenger";
export { MatrixMessenger } from "./adapters/matrix/matrix-messenger";
export { SlackMessenger } from "./adapters/slack/slack-messenger";
export { TelegramMessenger } from "./adapters/telegram/telegram-messenger";
export { WhatsappMessenger } from "./adapters/whatsapp/whatsapp-messenger";

export {
	type BroadcastEvent,
	BroadcastService,
} from "./application/broadcast-service";
export {
	type MessengerEntry,
	MessengerRegistry,
} from "./application/messenger-registry";

export {
	type MessengerConfig,
	MessengerConfigSchema,
	type MessengersConfig,
	MessengersConfigSchema,
} from "./config";

export {
	MESSENGER_KINDS,
	type MessengerCapabilities,
	type MessengerKind,
	type MessengerStatus,
} from "./domain/messenger-instance";

export type { Messenger, MessengerContext } from "./ports/messenger";
