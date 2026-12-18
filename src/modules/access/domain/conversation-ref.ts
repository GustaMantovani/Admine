import type { SourceId } from "./source-id";

export const CONVERSATION_KINDS = ["channel", "direct", "thread"] as const;
export type ConversationKind = (typeof CONVERSATION_KINDS)[number];

export type ConversationRef = {
	source: SourceId;
	id: string;
	kind: ConversationKind;
};
