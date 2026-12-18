import type { Database } from "bun:sqlite";
import type { ConversationRef } from "../../domain/conversation-ref";
import type { SourceId } from "../../domain/source-id";
import type { ChannelRepository } from "../../ports/channel-repository";

type Row = {
	source_id: string;
	conversation_id: string;
	kind: string;
	added_at: string;
};

export class SqliteChannelRepository implements ChannelRepository {
	constructor(
		private readonly db: Database,
		private readonly source: SourceId,
	) {}

	async seed(bootstrap: readonly string[]): Promise<void> {
		throw new Error("Not implemented");
	}

	async isAuthorized(conversationId: string): Promise<boolean> {
		throw new Error("Not implemented");
	}

	async add(conversation: ConversationRef): Promise<void> {
		throw new Error("Not implemented");
	}

	async remove(conversationId: string): Promise<void> {
		throw new Error("Not implemented");
	}

	async list(): Promise<ConversationRef[]> {
		throw new Error("Not implemented");
	}
}
