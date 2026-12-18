import type { Database } from "bun:sqlite";
import type { SourceId } from "../../domain/source-id";
import type { AdminEntry, AdminRepository } from "../../ports/admin-repository";

type Row = {
	source_id: string;
	external_id: string;
	scope: string;
	granted_at: string;
};

export class SqliteAdminRepository implements AdminRepository {
	readonly mutable = true;

	constructor(
		private readonly db: Database,
		private readonly source: SourceId,
	) {}

	async seed(bootstrap: readonly string[]): Promise<void> {
		throw new Error("Not implemented");
	}

	async isAdmin(externalId: string): Promise<boolean> {
		throw new Error("Not implemented");
	}

	async grant(externalId: string): Promise<void> {
		throw new Error("Not implemented");
	}

	async revoke(externalId: string): Promise<void> {
		throw new Error("Not implemented");
	}

	async list(): Promise<AdminEntry[]> {
		throw new Error("Not implemented");
	}
}
