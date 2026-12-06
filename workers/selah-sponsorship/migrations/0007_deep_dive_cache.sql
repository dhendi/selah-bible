-- Permanent cache for long-form Deep Dive expository commentaries
CREATE TABLE IF NOT EXISTS deep_dives_cache (
  cache_key TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  markdown TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
