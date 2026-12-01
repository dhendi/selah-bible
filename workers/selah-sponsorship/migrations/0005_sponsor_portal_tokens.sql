-- Read-only per-sponsor analytics portal token
ALTER TABLE sponsors ADD COLUMN report_token TEXT;
CREATE INDEX IF NOT EXISTS idx_sponsors_report_token ON sponsors(report_token);
