export type AdminEntry = {
	externalId: string;
	grantedAt?: string;
};

export interface AdminRepository {
	readonly mutable: boolean;
	isAdmin(externalId: string): Promise<boolean>;
	grant(externalId: string): Promise<void>;
	revoke(externalId: string): Promise<void>;
	list(): Promise<AdminEntry[]>;
}
