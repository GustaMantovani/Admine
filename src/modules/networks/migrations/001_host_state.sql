CREATE TABLE networks_host_state (
	network_id TEXT PRIMARY KEY,
	host_member_id TEXT,
	addresses_json TEXT NOT NULL DEFAULT '[]',
	updated_at TEXT NOT NULL
);
