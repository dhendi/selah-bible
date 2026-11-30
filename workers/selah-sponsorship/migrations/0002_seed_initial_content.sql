-- Starter editorial seed data for local & preview testing (safe to edit/archive via admin endpoints)

INSERT OR IGNORE INTO sponsors (
  id, slug, name, category, denomination, short_description, full_description,
  mission_statement, ministry_programs_json, website_url, livestream_url,
  public_contact_email, social_links_json, tier_id, is_paid_sponsor, status,
  is_featured_explore, is_spotlight, sponsorship_starts_at, sponsorship_expires_at,
  manual_payment_status, renewal_status, approved_by, approved_at
) VALUES
  (
    'sp-grace-chapel',
    'grace-heritage-fellowship',
    'Grace Heritage Fellowship',
    'church',
    'Protestant / Non-Denominational',
    'A neighborhood Scripture-teaching church supporting weekly family Bible literacy and local mercy outreach.',
    'Grace Heritage Fellowship gathers weekly for verse-by-verse teaching, choral hymn singing, and neighborhood care. Through Selah, we help keep ad-free Scripture reading accessible for families and students.',
    'Equipping households to read, sing, and practice Scripture together every day.',
    '["Sunday Morning Worship & Verse-by-Verse Teaching","Wednesday Evening Psalms & Prayer","Youth Scripture Memory Fellowship","Neighborhood Food & Care Pantry"]',
    'https://example.org/grace-heritage',
    'https://example.org/grace-heritage/live',
    'hello@graceheritage.example.org',
    '{"youtube":"https://youtube.com","instagram":"https://instagram.com"}',
    'tier-featured',
    1,
    'approved',
    1,
    1,
    '2026-01-01T00:00:00Z',
    '2027-12-31T23:59:59Z',
    'paid',
    'renewing',
    'system-seed',
    '2026-11-30T00:00:00Z'
  ),
  (
    'sp-living-word-academy',
    'living-word-christian-academy',
    'Living Word Christian Academy',
    'school',
    'Interdenominational Christian',
    'K-12 classical Christian school encouraging daily Bible reading and character formation.',
    'Living Word Christian Academy partners with parents to nurture thoughtful readers of Scripture, classic literature, and sacred music.',
    'Forming joyful learners rooted in the Word of God.',
    '["Morning Chapel & Hymnal Singing","Family Bible Reading Challenge","Classical Humanities & Scripture"]',
    'https://example.org/living-word-academy',
    NULL,
    'admissions@livingword.example.org',
    '{"facebook":"https://facebook.com"}',
    'tier-community',
    0,
    'approved',
    0,
    0,
    '2026-01-01T00:00:00Z',
    NULL,
    'n/a',
    'manual',
    'system-seed',
    '2026-11-30T00:00:00Z'
  );

INSERT OR IGNORE INTO scripture_of_the_week (
  id, reference, chapter_id, verse_start, verse_end, verse_text, reflection,
  sponsor_id, sponsor_label, status, active_from, active_until, approved_by, approved_at
) VALUES
  (
    'sotw-psalm-119-105',
    'Psalm 119:105',
    'PSA-119',
    105,
    105,
    'Thy word is a lamp unto my feet, and a light unto my path.',
    'Scripture rarely illuminates ten miles down the road at once—it gives faithful light for the very next step. Slow down today and let one clear verse steady your footing.',
    'sp-grace-chapel',
    'Supported by Grace Heritage Fellowship',
    'approved',
    '2026-01-01T00:00:00Z',
    '2027-12-31T23:59:59Z',
    'system-seed',
    '2026-11-30T00:00:00Z'
  );

INSERT OR IGNORE INTO sponsored_events (
  id, sponsor_id, title, description, event_type, starts_at, ends_at,
  location_text, online_url, registration_url, expires_at, status, approved_by, approved_at
) VALUES
  (
    'evt-psalms-hymn-night',
    'sp-grace-chapel',
    'Evening of Psalms & Classic Hymns',
    'An unhurried evening of congregational hymn singing, responsive Psalm reading, and prayer open to neighbors and visiting families.',
    'service',
    '2026-12-13T18:00:00Z',
    '2026-12-13T19:30:00Z',
    'Main Sanctuary · 410 Cedar Ave',
    'https://example.org/grace-heritage/live',
    'https://example.org/grace-heritage/hymn-night',
    '2027-12-31T23:59:59Z',
    'approved',
    'system-seed',
    '2026-11-30T00:00:00Z'
  ),
  (
    'evt-family-bible-openhouse',
    'sp-living-word-academy',
    'Family Scripture & Storybook Morning',
    'Interactive Bible storytelling morning for elementary families, complete with take-home family reading guides.',
    'community',
    '2026-12-19T10:00:00Z',
    '2026-12-19T12:00:00Z',
    'Academy Library Hall',
    NULL,
    'https://example.org/living-word-academy/events',
    '2027-12-31T23:59:59Z',
    'approved',
    'system-seed',
    '2026-11-30T00:00:00Z'
  );
