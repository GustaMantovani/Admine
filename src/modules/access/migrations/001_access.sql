CREATE TABLE access_admins (
	source_id TEXT NOT NULL,
	external_id TEXT NOT NULL,
	scope TEXT NOT NULL DEFAULT '*',
	granted_at TEXT NOT NULL,
	PRIMARY KEY (source_id, external_id, scope)
);

CREATE TABLE access_channels (
	source_id TEXT NOT NULL,
	conversation_id TEXT NOT NULL,
	kind TEXT NOT NULL CHECK (kind IN ('channel', 'direct', 'thread')),
	added_at TEXT NOT NULL,
	PRIMARY KEY (source_id, conversation_id)
);
