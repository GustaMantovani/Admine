import type { Logger } from "../../../platform/logger";
import type { Network } from "../ports/network";
import type { NetworksService } from "./networks-service";

export type HostAddressWatcherOptions = {
	pollIntervalMs: number;
	retry: { attempts: number; delayMs: number };
};

export class HostAddressWatcher {
	constructor(
		private readonly network: Network,
		private readonly service: NetworksService,
		private readonly options: HostAddressWatcherOptions,
		private readonly logger: Logger,
	) {}

	async start(): Promise<void> {
		throw new Error("Not implemented");
	}

	stop(): void {
		throw new Error("Not implemented");
	}
}
