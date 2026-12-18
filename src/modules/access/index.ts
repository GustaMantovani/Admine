import type { ModuleMigrations } from "../../platform/db/migration-runner";
import accessMigration from "./migrations/001_access.sql" with { type: "text" };

export const accessMigrations: ModuleMigrations = {
	module: "access",
	migrations: [accessMigration],
};

export { LocalTrustAdminRepository } from "./adapters/local-trust-admin-repository";
export { SqliteAdminRepository } from "./adapters/sqlite/sqlite-admin-repository";
export { SqliteChannelRepository } from "./adapters/sqlite/sqlite-channel-repository";
export { TokenAdminRepository } from "./adapters/token-admin-repository";

export {
	AccessRegistry,
	type SourceRepositories,
} from "./application/access-registry";
export {
	type AdminTarget,
	AuthorizationService,
} from "./application/authorization-service";

export {
	CONVERSATION_KINDS,
	type ConversationKind,
	type ConversationRef,
} from "./domain/conversation-ref";
export * from "./domain/errors";
export type { Principal } from "./domain/principal";
export { ROLES, type Role } from "./domain/role";
export { CLI_SOURCE, HTTP_SOURCE, type SourceId } from "./domain/source-id";

export type { AdminEntry, AdminRepository } from "./ports/admin-repository";
export type { ChannelRepository } from "./ports/channel-repository";
