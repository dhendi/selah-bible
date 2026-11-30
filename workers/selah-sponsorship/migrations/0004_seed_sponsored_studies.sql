-- Phase 3 Starter Seed: Approved Sponsored Bible Study Collection
INSERT OR IGNORE INTO sponsored_studies (
  id, slug, sponsor_id, title, description, scripture_refs_json, lessons_json,
  status, approved_by, approved_at
) VALUES
  (
    'study-walking-in-wisdom',
    'walking-in-wisdom-for-households',
    'sp-grace-chapel',
    'Walking in Wisdom: Household Devotions',
    'A three-part guided Scripture study exploring daily trust, wise speech, and steady perseverance for families and small groups.',
    '["PRO-3","JAS-1","PSA-119"]',
    '[
      {
        "title": "Lesson 1: Trusting Beyond Our Own Sight",
        "chapterId": "PRO-3",
        "reference": "Proverbs 3:5–6",
        "summary": "Learning to bring daily decisions, anxieties, and family plans before the Lord rather than leaning solely on our own calculations."
      },
      {
        "title": "Lesson 2: Asking for Wisdom Without Doubt",
        "chapterId": "JAS-1",
        "reference": "James 1:5–8",
        "summary": "How God generously gives practical wisdom in trials when we ask in steady faith."
      },
      {
        "title": "Lesson 3: One Lamp-Lit Step at a Time",
        "chapterId": "PSA-119",
        "reference": "Psalm 119:105–112",
        "summary": "Letting daily Scripture reading shape habits of patience, truthfulness, and quiet gratitude."
      }
    ]',
    'approved',
    'system-seed',
    '2026-11-30T00:00:00Z'
  );
