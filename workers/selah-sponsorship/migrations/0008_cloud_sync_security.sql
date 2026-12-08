-- Strengthen Cloud Sync with per-profile lockout tracking and endpoint rate limits
ALTER TABLE cloud_sync_profiles ADD COLUMN failed_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE cloud_sync_profiles ADD COLUMN locked_until TEXT;

CREATE TABLE IF NOT EXISTS sync_rate_limits (
  rate_key TEXT PRIMARY KEY,
  window_start_ms INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0
);
