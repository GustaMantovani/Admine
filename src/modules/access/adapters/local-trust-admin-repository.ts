import type { AdminEntry, AdminRepository } from "../ports/admin-repository";

export class LocalTrustAdminRepository implements AdminRepository {
	readonly mutable = false;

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
