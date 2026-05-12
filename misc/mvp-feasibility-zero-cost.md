# Building a Better VLR.gg — $0 MVP Feasibility Report

> **Based on:** "Building a Better VLR.gg — Complete Research Report" (May 12, 2026)  
> **Purpose:** Assess practical viability of a $0-cost MVP showcase for clients and sponsors

---

## Short Answer

**Yes, it's realistic — but with clear constraints you need to know upfront.**

A compelling MVP that showcases differentiation from VLR.gg can be built and deployed for $0 in 4–6 weeks by a single developer. The open-source community has already built every missing piece individually — your job is to integrate them into one polished product.

---

## What's Genuinely Free

| Layer | Free Option | Constraint |
|---|---|---|
| **Frontend** | Next.js + Tailwind + shadcn/ui on **Vercel free tier** | 100 GB bandwidth/mo |
| **Data source** | `axsddlr/vlrggapi` (open-source VLR.gg scraper) | Fragile — breaks if VLR changes HTML |
| **Static game data** | `valorant-api.com` (agents, maps, weapons) | No auth needed, fully free |
| **Player stats** | HenrikDev unofficial API | 30 req/min free tier |
| **Esports data** | Liquipedia API (brackets, rosters, earnings) | Undocumented rate limits |
| **Database** | **Neon PostgreSQL** free tier | 0.5 GB storage, limited compute |
| **Cache** | **Upstash Redis** free tier | 10K req/day |
| **Auth** | NextAuth.js (Discord + Twitter OAuth) | Fully free |
| **Charts** | Recharts + D3.js | Fully free |
| **Search** | Meilisearch (self-host) or Typesense Cloud free tier | Meilisearch needs a server |

---

## The Real Bottlenecks (Be Honest With Yourself)

### 1. The Scraper Is Your Entire Data Pipeline — And It's Fragile

- VLR.gg has **no public API**. All data comes from scraping VLR.gg HTML via `vlrggapi`.
- VLR changed a column in 2022 → **broke every scraper simultaneously** (confirmed across GitHub issues in the research).
- For MVP demo purposes: **this is fine.**
- For impressing sponsors live: one scraper break = site goes blank.
- **Mitigation:** Pre-fetch and cache data snapshots so demo never depends on live scraping.

### 2. Live Scores Cost Money at Scale — Mock It for Demo

- Real-time WebSocket live scores need reliable hosting (Railway/Fly.io = ~$5–$10/mo minimum).
- **For MVP/showcase:** Pre-populate 10–20 historical match replays and demo the UX.
- Sponsors care about the *design and concept*, not live infrastructure.

### 3. Vercel Free Tier Has Limits

- The original `vlrggapi` **went down on Vercel free tier** under real traffic.
- For a showcase demo with low traffic: completely fine.
- **Solution:** Run the scraper separately — locally, or on Render's free tier.

### 4. Neon DB Storage Fills Fast

- 0.5 GB free limit fills up quickly with match history.
- For MVP: store only the last 90 days of matches.

---

## Recommended MVP Scope (4–6 Weeks, One Developer)

Focus on **3 pages that show your differentiation** — not a full clone.

| Page | What It Shows Clients/Sponsors | Data Source |
|---|---|---|
| **Match page** (with better stats viz) | Radar charts, trend lines, HLTV-style stat categories vs VLR's plain table | vlrggapi |
| **Player comparison tool** | The #3 missing feature VLR doesn't have — side-by-side H2H | vlrggapi + Recharts RadarChart |
| **Agent meta dashboard** | The #4 missing feature — win rates by agent/map/patch | vlrggapi + valorant-api.com |

These 3 pages directly demonstrate the gap you're filling and are the most compelling to endemic sponsors (Logitech, NordVPN, NVIDIA all want to be associated with analytics-first content).

---

## Exact Free Stack for MVP

```
Frontend:   Next.js 15 (App Router) + Tailwind v4 + shadcn/ui  → Vercel free tier
Data layer: vlrggapi (self-hosted locally / Render free tier)   → $0
Database:   Neon PostgreSQL free tier (cache parsed data)       → $0
Static API: valorant-api.com (agents/maps)                      → $0
Charts:     Recharts (radar, line, bar) + D3.js (heatmaps)      → $0
Auth:       NextAuth.js v5 (Discord OAuth)                      → $0
Design:     VALORANT dark theme (#0d0e13 bg, #ff4655 accent)    → $0
Hosting:    Vercel (frontend) + Render (scraper/API)            → $0
```

**Total monthly cost: $0**

---

## Dark Theme Design System (Use This)

Taken from `kcarreckarre/coachos` — a production VALORANT coaching app:

```css
:root {
  --bg:     #0d0e13;  /* Deepest background */
  --bg2:    #13141a;  /* Card backgrounds, sidebars */
  --bg3:    #1a1b24;  /* Input fields, inner sections */
  --bg4:    #22232f;  /* Progress track, hover states */
  --border: #2a2b38;  /* All borders */
  --text:   #e8e9f0;  /* Primary text */
  --text2:  #9899a8;  /* Secondary/muted text */
  --accent: #ff4655;  /* VALORANT brand red — CTAs, live indicators */
  --accent2:#3b82f6;  /* Blue — secondary highlights */
  --green:  #22c55e;  /* Win/positive indicators */
}
```

Default to dark mode. Offer light as an opt-in. Esports audiences skew heavily dark.

---

## What Each MVP Page Should Contain

### Page 1: Match Page (Better Stats Visualization)

VLR.gg shows a flat table with ~10 stats. Your version shows:

| Stat Type | Visualization | Library |
|---|---|---|
| All-round player rating | **Spider/radar chart** (5 axes: Mechanics, Game Sense, Trading, Entry, Clutch) | Recharts `<RadarChart>` |
| ACS trend over last 20 maps | **Sparkline area chart** | Recharts `<AreaChart>` mini |
| K/D/A breakdown | Horizontal bar chart | Recharts `<BarChart layout="vertical">` |
| ATK vs DEF performance split | Side-by-side bar | Recharts `<BarChart>` |

### Page 2: Player Comparison Tool (H2H)

VLR.gg has zero comparison tooling. Users literally open two tabs manually.

- Search for any two pro players
- Side-by-side radar charts
- Stat differentials highlighted (green/red)
- Filter by: tournament tier, map, time range
- This alone is enough to impress clients

### Page 3: Agent Meta Dashboard

VLR.gg has no meta analytics. This page shows:

- Agent win rate by map (heatmap grid via D3.js)
- Pick rate trends over time (line chart)
- Top agents per role per patch
- All sourced from valorant-api.com (free) + vlrggapi scraped match stats

---

## Three Honest Risks

### Risk 1: Riot's Grey Area
Scraping VLR.gg (not Riot directly) is legally cleaner, but building a business on scraped data is fragile. For MVP showcase = fine. For production = you need GRID.gg or PandaScore partnership.

### Risk 2: No Betting = One Revenue Stream Closed
You cannot show betting odds if you want to use Riot's official API later. Riot's developer policy explicitly bans betting/gambling functionality. Don't design your MVP around that revenue stream — it closes the path to Riot partnership.

### Risk 3: Data Freshness on Free Tiers
Neon's 0.5 GB and Upstash's 10K req/day limits are fine for a demo. They'll hit walls at ~1,000 daily active users. Plan your pitch around the product quality, not scale.

---

## Realistic Timeline

| Phase | Duration | Deliverable |
|---|---|---|
| **MVP — Showcase** | 4–6 weeks | 3 killer pages (match viz, comparison, agent meta), dark theme, mobile-responsive, deployed on Vercel |
| **Sponsor-ready** | +2 weeks | Add basic forum/comments, player search, pick'em vote predictions |
| **Post-funding** | After first sponsor | Full stack ($400–750/mo infra), live scores WebSocket, subscription tiers |

---

## What Sponsors Will Pay For (Post-MVP)

Once you have the MVP deployed and can show traffic/engagement:

| Revenue Stream | Conservative/mo | Optimistic/mo |
|---|---|---|
| Endemic direct sponsors (Logitech, NordVPN, NVIDIA, G Fuel) | $40K | $200K |
| Programmatic display ads (gaming networks) | $25K | $100K |
| Premium subscription (Dotabuff Plus model, $4.99–$9.99/mo) | $15K | $125K |
| B2B data API licensing (teams, media, fantasy) | $5K | $75K |
| **Total** | **$85K** | **$500K** |

The MVP's job is not to make money — it's to make the pitch real.

---

## Key Open-Source Repositories to Build On

| Repository | What to Use It For |
|---|---|
| [`axsddlr/vlrggapi`](https://github.com/axsddlr/vlrggapi) | Primary data source — scrapes VLR.gg, exposes REST API |
| [`Henrik-3/unofficial-valorant-api`](https://github.com/Henrik-3/unofficial-valorant-api) | Player-level in-game stats (ranked MMR, match history) |
| [`harsh-1o/Valorant-VCT-Teams-Comparator`](https://github.com/harsh-1o/Valorant-VCT-Teams-Comparator) | Reference for the player comparison tool |
| [`abhay-k07/Valorant-Esports-Tournament-Ecosystem`](https://github.com/abhay-k07/Valorant-Esports-Tournament-Ecosystem) | 261K-record historical VCT database to seed your DB |
| [`kcarreckarre/coachos`](https://github.com/kcarreckarre/coachos) | VALORANT dark theme design system (CSS variables above) |
| [`VANCIMJOAO/orbital-cs2`](https://github.com/VANCIMJOAO/orbital-cs2) | Full-stack esports platform reference architecture |

---

## Bottom Line

**Completely practical at $0 for a compelling MVP showcase.**

The differentiation that impresses sponsors isn't the data (VLR already has it) — it's the **UX, analytics depth, and mobile experience**, all of which cost $0 to build.

**One critical rule for live demos:** Build your showcase on pre-fetched snapshot data. The scraper is your Achilles heel. Never demo against live scraping — VLR can rate-limit or change HTML at any time and your demo will break mid-presentation.
