import type { ConversationRef } from "../domain/conversation-ref";

export interface ChannelRepository {
	isAuthorized(conversationId: string): Promise<boolean>;
	add(conversation: ConversationRef): Promise<void>;
	remove(conversationId: string): Promise<void>;
	list(): Promise<ConversationRef[]>;
}
