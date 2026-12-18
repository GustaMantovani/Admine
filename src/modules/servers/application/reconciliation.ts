import type { ServerRecord } from "../domain/game-server";
import type { GameTypeId } from "../domain/game-types/game-type";
import type {
	OrchestratorRef,
	OrchestratorServerSummary,
	ServerOrchestrator,
} from "../ports/server-orchestrator";
import type { PortAllocator } from "./port-allocator";
import type { ServerRegistry } from "./server-registry";

export type ReconciliationReport = {
	missing: ServerRecord[];
	restored: ServerRecord[];
	unmanaged: OrchestratorServerSummary[];
};

export type AdoptServerInput = {
	ref: OrchestratorRef;
	name: string;
	type?: GameTypeId;
};

export class Reconciliation {
	constructor(
		private readonly orchestrator: ServerOrchestrator,
		private readonly registry: ServerRegistry,
		private readonly portAllocator: PortAllocator,
	) {}

	async reconcile(): Promise<ReconciliationReport> {
		throw new Error("Not implemented");
	}

	async adopt(input: AdoptServerInput): Promise<ServerRecord> {
		throw new Error("Not implemented");
	}

	async forget(nameOrId: string): Promise<ServerRecord> {
		throw new Error("Not implemented");
	}
}
