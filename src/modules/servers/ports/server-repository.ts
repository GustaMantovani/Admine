import type { ServerRecord, ServerState } from "../domain/game-server";

export interface ServerRepository {
	insert(record: ServerRecord): Promise<void>;
	findById(id: string): Promise<ServerRecord | undefined>;
	findByName(name: string): Promise<ServerRecord | undefined>;
	findByOrchestratorRef(ref: string): Promise<ServerRecord | undefined>;
	list(): Promise<ServerRecord[]>;
	updateState(id: string, state: ServerState): Promise<void>;
	delete(id: string): Promise<void>;
}
