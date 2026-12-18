import type { ConversationRef } from "../domain/conversation-ref";
import type { Principal } from "../domain/principal";
import type { Role } from "../domain/role";
import type { SourceId } from "../domain/source-id";
import type { AdminEntry } from "../ports/admin-repository";
import type { AccessRegistry, SourceRepositories } from "./access-registry";

export type AdminTarget = { source: SourceId; externalId: string };

export class AuthorizationService {
	constructor(private readonly registry: AccessRegistry) {}

	registerSource(source: SourceId, repositories: SourceRepositories): void {
		throw new Error("Not implemented");
	}

	async authorize(
		principal: Principal,
		required: Role,
		conversation?: ConversationRef,
	): Promise<void> {
		throw new Error("Not implemented");
	}

	async isAdmin(principal: Principal): Promise<boolean> {
		throw new Error("Not implemented");
	}

	async grantAdmin(actor: Principal, target: AdminTarget): Promise<void> {
		throw new Error("Not implemented");
	}

	async revokeAdmin(actor: Principal, target: AdminTarget): Promise<void> {
		throw new Error("Not implemented");
	}

	async listAdmins(actor: Principal): Promise<AdminEntry[]> {
		throw new Error("Not implemented");
	}

	async authorizeChannel(
		actor: Principal,
		conversation: ConversationRef,
	): Promise<void> {
		throw new Error("Not implemented");
	}

	async unauthorizeChannel(
		actor: Principal,
		conversation: ConversationRef,
	): Promise<void> {
		throw new Error("Not implemented");
	}

	async listChannels(actor: Principal): Promise<ConversationRef[]> {
		throw new Error("Not implemented");
	}

	async listAuthorizedChannels(): Promise<ConversationRef[]> {
		throw new Error("Not implemented");
	}
}
