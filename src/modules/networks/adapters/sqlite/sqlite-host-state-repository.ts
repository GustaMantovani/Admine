import type { Database } from "bun:sqlite";
import type { NetworkId } from "../../domain/network-definition";
import type {
	HostState,
	HostStateRepository,
} from "../../ports/host-state-repository";

type Row = {
	network_id: string;
	host_member_id: string | null;
	addresses_json: string;
	updated_at: string;
};

export class SqliteHostStateRepository implements HostStateRepository {
	constructor(private readonly db: Database) {}

	async get(networkId: NetworkId): Promise<HostState | undefined> {
		throw new Error("Not implemented");
	}

	async save(state: HostState): Promise<void> {
		throw new Error("Not implemented");
	}

	async deleteAllExcept(networkIds: readonly NetworkId[]): Promise<void> {
		throw new Error("Not implemented");
	}
}
