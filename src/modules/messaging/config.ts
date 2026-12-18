import { z } from "zod";
import { CLI_SOURCE, HTTP_SOURCE } from "../access";

const RESERVED_IDS = [CLI_SOURCE, HTTP_SOURCE];

const InstanceIdSchema = z
	.string()
	.regex(
		/^[a-z0-9]+(-[a-z0-9]+)*$/,
		"use lowercase letters, numbers and hyphens",
	)
	.refine((id) => !RESERVED_IDS.includes(id), "this id is reserved");

const StoredAdminsSchema = z.object({
	mode: z.literal("stored"),
	bootstrap: z.array(z.string()).default([]),
});

const DiscordRoleAdminsSchema = z.object({
	mode: z.literal("discord-role"),
	roleId: z.string(),
});

const ChannelsSchema = z
	.object({ bootstrap: z.array(z.string()).default([]) })
	.prefault({});

const MessengerBaseSchema = {
	id: InstanceIdSchema,
	admins: StoredAdminsSchema.prefault({ mode: "stored" }),
	channels: ChannelsSchema,
};

const MailServerSchema = z.object({
	host: z.string(),
	port: z.number().int().min(1).max(65535),
	user: z.string(),
	password: z.string(),
});

const DiscordMessengerSchema = z.object({
	...MessengerBaseSchema,
	kind: z.literal("discord"),
	token: z.string(),
	guildId: z.string().optional(),
	admins: z
		.discriminatedUnion("mode", [StoredAdminsSchema, DiscordRoleAdminsSchema])
		.prefault({ mode: "stored" }),
});

const TelegramMessengerSchema = z.object({
	...MessengerBaseSchema,
	kind: z.literal("telegram"),
	token: z.string(),
});

const EmailMessengerSchema = z.object({
	...MessengerBaseSchema,
	kind: z.literal("email"),
	imap: MailServerSchema.extend({
		port: MailServerSchema.shape.port.default(993),
	}),
	smtp: MailServerSchema.extend({
		port: MailServerSchema.shape.port.default(465),
	}),
	pollIntervalMs: z.number().int().positive().default(30_000),
	subjectPrefix: z.string().default("[admine]"),
});

const MatrixMessengerSchema = z.object({
	...MessengerBaseSchema,
	kind: z.literal("matrix"),
	homeserverUrl: z.url(),
	accessToken: z.string(),
});

const SlackMessengerSchema = z.object({
	...MessengerBaseSchema,
	kind: z.literal("slack"),
	botToken: z.string(),
	appToken: z.string(),
});

const WhatsappMessengerSchema = z.object({
	...MessengerBaseSchema,
	kind: z.literal("whatsapp"),
	sessionDir: z.string().default(".data/whatsapp"),
});

export const MessengerConfigSchema = z.discriminatedUnion("kind", [
	DiscordMessengerSchema,
	TelegramMessengerSchema,
	EmailMessengerSchema,
	MatrixMessengerSchema,
	SlackMessengerSchema,
	WhatsappMessengerSchema,
]);

export const MessengersConfigSchema = z
	.array(MessengerConfigSchema)
	.default([])
	.refine(
		(messengers) =>
			new Set(messengers.map((messenger) => messenger.id)).size ===
			messengers.length,
		"messenger ids must be unique",
	);

export type MessengerConfig = z.infer<typeof MessengerConfigSchema>;
export type MessengersConfig = z.infer<typeof MessengersConfigSchema>;
export type DiscordMessengerConfig = z.infer<typeof DiscordMessengerSchema>;
export type TelegramMessengerConfig = z.infer<typeof TelegramMessengerSchema>;
export type EmailMessengerConfig = z.infer<typeof EmailMessengerSchema>;
export type MatrixMessengerConfig = z.infer<typeof MatrixMessengerSchema>;
export type SlackMessengerConfig = z.infer<typeof SlackMessengerSchema>;
export type WhatsappMessengerConfig = z.infer<typeof WhatsappMessengerSchema>;
