import { InvalidServerPorts, PortRangeExhausted } from "../domain/errors";
import type {
	PortProtocol,
	PortPurpose,
	PortRange,
	ServerPorts,
} from "../domain/port-purpose";
import type {
	PortReservation,
	PortReservationRepository,
} from "../ports/port-reservation-repository";

export type PortRequest = {
	purpose: PortPurpose;
	protocol: PortProtocol;
	range: PortRange;
};

export class PortAllocator {
	constructor(private readonly reservations: PortReservationRepository) {}

	async reserve(
		serverId: string,
		requests: readonly PortRequest[],
	): Promise<ServerPorts> {
		const ports: Partial<Record<PortPurpose, number>> = {};
		try {
			for (const request of requests) {
				ports[request.purpose] = await this.reserveOne(serverId, request);
			}
		} catch (error) {
			await this.reservations.releaseServer(serverId);
			throw error;
		}

		if (ports.game === undefined)
			throw new InvalidServerPorts("Every server needs a game port");
		return ports as ServerPorts;
	}

	async reserveExact(
		serverId: string,
		reservations: readonly Omit<PortReservation, "serverId">[],
	): Promise<ServerPorts> {
		throw new Error("Not implemented");
	}

	async release(serverId: string): Promise<void> {
		await this.reservations.releaseServer(serverId);
	}

	async reservationsOf(serverId: string): Promise<PortReservation[]> {
		return this.reservations.findByServer(serverId);
	}

	private async reserveOne(
		serverId: string,
		request: PortRequest,
	): Promise<number> {
		const reserved = await this.reservations.reservedPorts();

		for (let port = request.range.min; port <= request.range.max; port++) {
			if (reserved.has(port)) continue;
			if (
				await this.reservations.tryReserve({
					port,
					serverId,
					purpose: request.purpose,
				})
			)
				return port;
		}

		throw new PortRangeExhausted(
			`No free ${request.protocol.toUpperCase()} port for ${request.purpose} between ${request.range.min} and ${request.range.max}`,
		);
	}
}
