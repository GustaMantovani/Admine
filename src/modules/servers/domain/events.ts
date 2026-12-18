import type { GameTypeId } from "./game-types/game-type";
import type { PortPurpose } from "./port-purpose";

export type ServerEventSubject = {
	id: string;
	name: string;
	type: GameTypeId;
};

type ServerEventBase = {
	server: ServerEventSubject;
	at: string;
};

export type ServerStarted = ServerEventBase & { type: "server.started" };
export type ServerStopped = ServerEventBase & { type: "server.stopped" };
export type ServerCrashed = ServerEventBase & { type: "server.crashed" };
export type ServerBackupCompleted = ServerEventBase & {
	type: "server.backupCompleted";
};
export type ServerPortsChanged = ServerEventBase & {
	type: "server.portsChanged";
	ports: { port: number; purpose: PortPurpose }[];
};

export type ServerEvent =
	| ServerStarted
	| ServerStopped
	| ServerCrashed
	| ServerBackupCompleted
	| ServerPortsChanged;

export type ServerEventType = ServerEvent["type"];
