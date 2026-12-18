export const MESSENGER_KINDS = [
	"discord",
	"telegram",
	"email",
	"matrix",
	"slack",
	"whatsapp",
] as const;
export type MessengerKind = (typeof MESSENGER_KINDS)[number];

export type MessengerCapabilities = {
	richText: boolean;
	attachments: boolean;
	nativeCommands: boolean;
	autocomplete: boolean;
};

export type MessengerStatus = "stopped" | "starting" | "running" | "failed";
