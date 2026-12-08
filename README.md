# Bituin — Interactive Bible Study, Illustrated Stories & Sanctuary Reader

Bituin is an offline-first, sanctuary-inspired Bible study application built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Capacitor 8** (iOS & Android), and a **Cloudflare Workers + D1 + R2** backend.

Designed for calm daily reading and deep study without recurring live-AI server costs, Selah bundles all 66 books of the World English Bible offline while streaming pre-generated narration audio and per-book Deep Dive commentaries from Cloudflare R2 with local Cache API persistence.

---

## Core Features

- **66-Book Bible Reader:** Full World English Bible (WEB) text offline with customizable typography, Sanctuary low-glare and high-contrast modes, verse bookmarks, multi-color highlights, personal study journal, and inline verse explanations.
- **100 Illustrated Stories & 100 Life Lessons:** Curated narrative arcs across 9 concise story packs with scene artwork, interactive story quizzes, and pre-generated Kokoro narration voices (`Clara`, `Michael`, `George`) streamed from Cloudflare R2.
- **1,189 Chapter Deep Dives & Word Lens:** Six-part historical, archaeological, walk-through, Christ-centered, Q&A, and practical studies for all 1,189 Bible chapters (`46` bundled offline + per-book R2 lazy loading cached offline on first open), paired with Hebrew & Greek Strong's word studies.
- **Explore & Biblical Atlas:**
  - **Interactive Antique Map (`MapView`):** Pan-and-zoom cartographic atlas covering the Ancient Near East, Sinai, and Paul's Mediterranean journeys.
  - **Find Church Nearby (`ChurchFinderView`):** Opt-in browser geolocation or city/ZIP lookup powered by OpenStreetMap Nominatim & Overpass API, with radius selection (`5` / `10` / `25` mi), denomination filtering, accessibility/service-time toggles, and distance sorting.
  - **Search, People Directory, Timeline, 4-Gospel Harmony, & Classic Hymnals.**
- **Today & Prayer Room:** Daily verse & Sabbath reading plans, reflection prompts, and personal prayer tracking.
- **Optional Cloud Sync:** Cross-device backup of bookmarks, highlights, reading progress, and journal notes via the Cloudflare Worker + D1.

---

## Architecture

```text
├── src/
│   ├── components/
│   │   ├── explore/        # MapView, ChurchFinderView, PeopleDirectory, Timeline, Harmony
│   │   ├── launch/         # Sanctuary Olive BibleCoverLaunch animation
│   │   ├── library/        # JournalTimeline, Bookmarks, PrayerRoomView
│   │   ├── partners/       # Sponsorship Hub, Events & Admin/Partner Portals
│   │   ├── reader/         # ReaderScreen, ChapterDeepDiveModal, ExplainVerseBottomSheet
│   │   ├── stories/        # Illustrated Stories, Lessons & Audio narration player
│   │   ├── subscription/   # SelahPlusModal & usage metering
│   │   └── today/          # TodayScreen & daily reading flows
│   ├── data/               # 66 book chapter modules, entities, stories, quizzes, hymnals
│   ├── services/           # R2 Deep Dive loader, Church Finder (OSM), billing, cloud sync
│   └── store/              # Global state & local persistence (useStudyStore.ts)
├── public/
│   ├── deep-dives/         # Offline bundled Deep Dives (stories, 46 milestone chapters, verses)
│   └── assets/             # Story & lesson illustrations
├── workers/
│   └── selah-sponsorship/  # Hono + Cloudflare D1 Worker (Sponsors, Events, Cloud Sync)
├── android/ & ios/         # Capacitor 8 native mobile projects (com.selah.bible)
└── scripts/                # Content verification, search index builder & asset tooling
```

### Zero-Recurring-AI Design
Selah serves all verse explanations, stories, Deep Dives, and narration audio from static bundles and Cloudflare R2 (`https://pub-b521244d963e491aa70558f42bce419f.r2.dev`), avoiding per-request LLM or TTS API costs.

---

## Running Locally

### Prerequisites
- **Node.js** 20+ and **npm**
- **Wrangler CLI** (for Cloudflare Worker / D1 / R2 management)
- **Xcode** (macOS, for iOS builds) and/or **Android Studio** (for Android builds)

### Web App Commands

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Lint (oxlint) & type-check / production build
npm run lint
npm run build

# Run content integrity tests
npm test

# Run Playwright end-to-end tests
npm run test:e2e

# Rebuild client search index
npm run build:search
```

---

## Cloudflare Worker Configuration (`workers/selah-sponsorship`)

The Worker runs on **Hono** + **Cloudflare D1** (`selah-sponsorship-db`) and powers partner sponsorships, community events, analytics, and optional user cloud sync.

1. **Install Worker dependencies:**
   ```bash
   cd workers/selah-sponsorship
   npm install
   ```
2. **Review `wrangler.jsonc`:**
   - `DB`: D1 database binding (`selah-sponsorship-db`)
   - `ALLOWED_ORIGINS`: Comma-separated CORS origins (e.g., GitHub Pages, `localhost`, `capacitor://localhost`)
3. **Run D1 Migrations:**
   ```bash
   # Local D1 (for wrangler dev)
   npm run db:migrate:local

   # Remote production D1
   npm run db:migrate:remote
   ```
4. **Configure Secrets & Deploy:**
   ```bash
   # Set admin bearer token for /api/v1/admin/* endpoints
   npx wrangler secret put ADMIN_API_TOKEN

   # Type-check and deploy
   npm run types
   npm run typecheck
   npm run deploy
   ```

---

## Native iOS & Android Builds (Capacitor 8)

Capacitor configuration lives in `capacitor.config.ts` (`appId: com.selah.bible`, `appName: Selah`, `webDir: dist`).

```bash
# Build web assets and sync into android/ and ios/
npm run cap:sync

# Open native IDEs
npm run cap:android
npm run cap:ios

# Regenerate splash screens & app icons from resources/
npm run cap:assets
```

---

## Subscriptions & Sponsorships

- **Selah+ / Bituin+ Subscriptions (`src/services/billingAdapter.ts`):**
  - Free tier includes the full 66-book Bible reader, unlimited simple verse explanations, the first 2 stories per pack, and narrator voice Clara.
  - **Bituin+** (`\$29.99/year` or `\$4.99/month`, 7-day trial) unlocks all 100 stories & lessons, Chapter Deep Dives, Hebrew/Greek Word Lens, and all narrator voices (`Clara`, `Michael`, `George`).
  - Uses **Stripe Checkout** payment links on web and **RevenueCat** on native iOS/Android when configured; falls back to an honest local preview unlock when billing env vars are unset.
- **Partners & Sponsorships (`src/components/partners/`):**
  - Churches, ministries, and Christian schools can sponsor free community access and publish verified profiles, events, and study resources stored in Cloudflare D1.

---

## Environment Variables & Deployment

Create a `.env.local` file in the project root as needed:

| Variable | Purpose |
| --- | --- |
| `VITE_SPONSORSHIP_API_URL` | Base URL for the Cloudflare Worker (`https://selah-sponsorship.dhendpanda.workers.dev` by default) |
| `VITE_STRIPE_CHECKOUT_MONTHLY_URL` | Stripe Checkout link for monthly Selah+ plan (Web) |
| `VITE_STRIPE_CHECKOUT_ANNUAL_URL` | Stripe Checkout link for annual Selah+ plan (Web) |
| `VITE_REVENUECAT_PUBLIC_KEY` | RevenueCat public SDK key for native iOS/Android in-app purchases |

Deploy the static web bundle (`dist/`) to GitHub Pages, Cloudflare Pages, or any static host, and deploy the backend via `npm run deploy` inside `workers/selah-sponsorship`.
