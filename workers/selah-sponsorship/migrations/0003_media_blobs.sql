-- Optional D1 media storage fallback when R2 is not enabled
CREATE TABLE IF NOT EXISTS media_blobs (
  key TEXT PRIMARY KEY,
  mime_type TEXT NOT NULL,
  data_base64 TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
