-- Cloud Sync profiles & AI Verse Q&A rate limiting
CREATE TABLE IF NOT EXISTS cloud_sync_profiles (
  sync_code TEXT PRIMARY KEY,
  pin_salt TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_cloud_sync_updated ON cloud_sync_profiles(updated_at);

CREATE TABLE IF NOT EXISTS ai_rate_limits (
  rate_key TEXT PRIMARY KEY,
  window_date TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0
);
