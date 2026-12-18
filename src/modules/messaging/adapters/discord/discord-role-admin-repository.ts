import type { AdminEntry, AdminRepository } from "../../../access";

export class DiscordRoleAdminRepository implements AdminRepository {
	readonly mutable = true;

	constructor(
		private readonly guildId: string | undefined,
		private readonly roleId: string,
	) {}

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
