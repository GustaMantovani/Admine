import type { ConversationRef, Principal } from "../modules/access";

export type InboundAttachment = {
	fileName: string;
	content: Blob;
};

export type InboundCommand = {
	principal: Principal;
	conversation?: ConversationRef;
	name: string;
	args: Record<string, unknown>;
	attachments?: InboundAttachment[];
};

export const SEVERITIES = ["info", "success", "warning", "error"] as const;
export type Severity = (typeof SEVERITIES)[number];

export type OutboundField = {
	name: string;
	value: string;
	inline?: boolean;
};

export type OutboundCode = {
	content: string;
	language?: string;
};

export type OutboundAttachment = {
	fileName: string;
	content: Blob | ReadableStream<Uint8Array>;
};

export type OutboundMessage = {
	severity: Severity;
	title?: string;
	text?: string;
	fields?: OutboundField[];
	code?: OutboundCode;
	attachment?: OutboundAttachment;
};
