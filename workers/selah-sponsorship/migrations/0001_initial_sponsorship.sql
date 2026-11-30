-- Selah Sponsorship & Ministry Features Schema (D1 / SQLite)

CREATE TABLE IF NOT EXISTS sponsorship_tiers (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  is_paid INTEGER NOT NULL DEFAULT 0,
  monthly_price_min_cents INTEGER NOT NULL DEFAULT 0,
  monthly_price_max_cents INTEGER NOT NULL DEFAULT 0,
  price_display TEXT NOT NULL,
  benefits_json TEXT NOT NULL DEFAULT '[]',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sponsors (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('church', 'ministry', 'publisher', 'school', 'business', 'community')),
  denomination TEXT,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  mission_statement TEXT,
  ministry_programs_json TEXT NOT NULL DEFAULT '[]',
  logo_url TEXT,
  website_url TEXT NOT NULL,
  livestream_url TEXT,
  public_contact_email TEXT,
  public_contact_phone TEXT,
  social_links_json TEXT NOT NULL DEFAULT '{}',
  tier_id TEXT NOT NULL REFERENCES sponsorship_tiers(id),
  is_paid_sponsor INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'suspended', 'rejected')),
  is_featured_explore INTEGER NOT NULL DEFAULT 0,
  is_spotlight INTEGER NOT NULL DEFAULT 0,
  sponsorship_starts_at TEXT,
  sponsorship_expires_at TEXT,
  manual_payment_status TEXT NOT NULL DEFAULT 'n/a' CHECK (manual_payment_status IN ('n/a', 'pending', 'paid', 'overdue', 'waived')),
  renewal_status TEXT NOT NULL DEFAULT 'manual' CHECK (renewal_status IN ('manual', 'renewing', 'expiring', 'lapsed')),
  approved_by TEXT,
  approved_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sponsors_status_paid ON sponsors(status, is_paid_sponsor);

CREATE TABLE IF NOT EXISTS scripture_of_the_week (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  verse_start INTEGER NOT NULL,
  verse_end INTEGER NOT NULL,
  verse_text TEXT NOT NULL,
  reflection TEXT NOT NULL,
  sponsor_id TEXT REFERENCES sponsors(id) ON DELETE SET NULL,
  sponsor_label TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'archived')),
  active_from TEXT NOT NULL,
  active_until TEXT NOT NULL,
  approved_by TEXT,
  approved_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sotw_active ON scripture_of_the_week(status, active_from, active_until);

CREATE TABLE IF NOT EXISTS sponsored_studies (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  sponsor_id TEXT NOT NULL REFERENCES sponsors(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  scripture_refs_json TEXT NOT NULL DEFAULT '[]',
  lessons_json TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'archived')),
  approved_by TEXT,
  approved_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sponsored_events (
  id TEXT PRIMARY KEY,
  sponsor_id TEXT NOT NULL REFERENCES sponsors(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_type TEXT NOT NULL CHECK (event_type IN ('service', 'bible_study', 'conference', 'retreat', 'youth', 'outreach', 'community')),
  starts_at TEXT NOT NULL,
  ends_at TEXT,
  location_text TEXT,
  online_url TEXT,
  registration_url TEXT,
  image_url TEXT,
  expires_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
  approved_by TEXT,
  approved_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_events_status_expires ON sponsored_events(status, expires_at, starts_at);

CREATE TABLE IF NOT EXISTS sponsor_applications (
  id TEXT PRIMARY KEY,
  organization_name TEXT NOT NULL,
  category TEXT NOT NULL,
  denomination TEXT,
  website_url TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  requested_tier_id TEXT REFERENCES sponsorship_tiers(id),
  logo_key TEXT,
  short_description TEXT NOT NULL,
  proposed_content_notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by TEXT,
  reviewed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sponsor_analytics_daily (
  metric_date TEXT NOT NULL,
  sponsor_id TEXT NOT NULL REFERENCES sponsors(id) ON DELETE CASCADE,
  metric_type TEXT NOT NULL CHECK (metric_type IN ('profile_view', 'resource_impression', 'resource_open', 'event_view', 'website_click')),
  total_count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (metric_date, sponsor_id, metric_type)
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Default Admin-Configurable Tiers
INSERT OR IGNORE INTO sponsorship_tiers (
  id, slug, name, is_paid, monthly_price_min_cents, monthly_price_max_cents, price_display, benefits_json, display_order, is_active
) VALUES
  (
    'tier-community',
    'community-supporter',
    'Community Supporter',
    0,
    0,
    0,
    'Free',
    '["Listed in Partners & Supporters directory","Public sponsor profile with website & social links","Eligible for community event listings"]',
    1,
    1
  ),
  (
    'tier-resource',
    'bible-resource-sponsor',
    'Bible Resource Sponsor',
    1,
    4900,
    9900,
    '$49–$99 / mo',
    '["Paid Partner badge in Partners directory","Sponsor attribution on approved Bible study collections","Monthly aggregate engagement report"]',
    2,
    1
  ),
  (
    'tier-featured',
    'featured-ministry-partner',
    'Featured Ministry Partner',
    1,
    14900,
    29900,
    '$149–$299 / mo',
    '["Everything in Bible Resource Sponsor","Eligible for Scripture of the Week & Ministry Spotlight","Featured placement in Explore & Events"]',
    3,
    1
  ),
  (
    'tier-founding',
    'founding-sponsor',
    'Founding Sponsor',
    1,
    49900,
    59900,
    '$499–$599 / mo',
    '["Priority Ministry Spotlight & Scripture of the Week rotation","Founding Sponsor designation","Dedicated quarterly impact & engagement summary"]',
    4,
    1
  );
