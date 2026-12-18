import type { SourceId } from "../domain/source-id";
import type { AdminRepository } from "../ports/admin-repository";
import type { ChannelRepository } from "../ports/channel-repository";

export type SourceRepositories = {
	admins: AdminRepository;
	channels?: ChannelRepository;
};

export class AccessRegistry {
	constructor(
		private readonly sources: Map<SourceId, SourceRepositories> = new Map(),
	) {}

	register(source: SourceId, repositories: SourceRepositories): void {
		throw new Error("Not implemented");
	}

	get(source: SourceId): SourceRepositories {
		throw new Error("Not implemented");
	}

	list(): [SourceId, SourceRepositories][] {
		throw new Error("Not implemented");
	}
}
