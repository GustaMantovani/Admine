export const SERVER_STATUS_CHANGE_KINDS = [
	"started",
	"stopped",
	"crashed",
	"backupCompleted",
] as const;
export type ServerStatusChangeKind =
	(typeof SERVER_STATUS_CHANGE_KINDS)[number];

export type ServerStatusChange = {
	orchestratorRef: string;
	kind: ServerStatusChangeKind;
	at: string;
};

export type ServerStatusChangeListener = (change: ServerStatusChange) => void;
