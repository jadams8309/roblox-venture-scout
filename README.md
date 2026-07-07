# 🚀 Roblox Venture Scout

> AI-powered product discovery and venture analysis platform for Roblox game developers.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Copy `.env.example` to `.env.local` and add your OpenAI API key:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini
```

### 3. Run dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| UI | React 19 + Tailwind CSS |
| Components | shadcn/ui |
| Animation | Framer Motion |
| Charts | Recharts |
| State | Zustand (persisted) |
| Data Fetching | TanStack Query |
| AI | OpenAI GPT-4o-mini |
| Database | Prisma + PostgreSQL (optional) |
| Icons | Lucide React |

---

## Analysis Sections (18+)

1. **Executive Summary** — One-paragraph game concept analysis
2. **Originality Score** — 0-100 gauge with similar games
3. **Market Saturation** — Low/Medium/High with competitor table
4. **Viral Velocity** — TikTok, YouTube, WOM scores + content ideas
5. **Retention Analysis** — Day 1/7/30 predictions with drop-off moments
6. **Monetization** — Gamepasses, Dev Products, UGC potential
7. **Player Psychology** — Dopamine hits, flex moments, grind loops
8. **Core Gameplay Loop** — Visual flowchart of the game cycle
9. **The Roast** — Brutal honest criticism of the idea
10. **The Pivot** — 3 improved versions of the concept
11. **72-Hour MVP** — Day-by-day build plan
12. **Game Design Document** — Full GDD with quests, events, bosses
13. **Developer Architecture** — Roblox folder structure, framework advice
14. **Monetization Planner** — Priced gamepasses and dev products
15. **AI Asset Generator** — Prompts for Leonardo, Midjourney, Firefly
16. **Lua Architecture** — Class diagrams, service hierarchy, networking
17. **Task Generator** — GitHub-ready issues with priority + time estimates
18. **Originality Scanner** — Similar game search with niche detection

---

## Development Roadmap

### Milestone 1 — Core MVP ✅
- [x] Project setup and architecture
- [x] OpenAI analysis pipeline
- [x] All 18 analysis sections
- [x] Idea Library with local persistence
- [x] Premium dark UI

### Milestone 2 — Database + Auth
- [ ] Prisma + PostgreSQL integration
- [ ] User authentication (NextAuth.js)
- [ ] Cloud-synced audit library
- [ ] User profiles

### Milestone 3 — Export + Sharing
- [ ] Export to PDF
- [ ] Export to Markdown
- [ ] Export to Notion
- [ ] Export to GitHub Issues
- [ ] Shareable audit links

### Milestone 4 — Real Data Integration
- [ ] Roblox API integration (live game data)
- [ ] Trending game crawler
- [ ] TikTok trend scanner
- [ ] YouTube trend scanner
- [ ] Reddit scanner (r/robloxgamedev)

### Milestone 5 — Intelligence Layer
- [ ] Genre heat maps
- [ ] Revenue estimation from real data
- [ ] Player count history
- [ ] Keyword popularity trends
- [ ] Automatic daily venture reports

### Milestone 6 — Collaboration
- [ ] Team workspaces
- [ ] Idea voting and comments
- [ ] Comparison tool (idea A vs idea B)
- [ ] AI-generated game concept suggestions

---

## Database Schema

```sql
-- Core audit table
audit_reports (
  id            TEXT PRIMARY KEY,
  created_at    TIMESTAMP,
  game_idea     TEXT,
  pinned        BOOLEAN,
  favorited     BOOLEAN,
  archived      BOOLEAN,
  tags          TEXT[],
  
  -- Verdict
  verdict_decision    TEXT,  -- BUILD | REWORK | BURN
  verdict_confidence  INT,
  verdict_reasoning   TEXT,
  
  -- Key scores (indexed for filtering)
  originality_score     INT,
  viral_overall_score   INT,
  retention_day1        INT,
  retention_day7        INT,
  retention_day30       INT,
  monetization_strength TEXT,
  
  -- Full section data as JSON
  originality_data      JSONB,
  market_saturation_data JSONB,
  viral_velocity_data   JSONB,
  retention_data        JSONB,
  monetization_data     JSONB,
  player_psychology_data JSONB,
  core_gameplay_loop_data JSONB,
  roast_data            JSONB,
  pivot_data            JSONB,
  mvp_plan_data         JSONB,
  gdd_data              JSONB,
  architecture_data     JSONB,
  monetization_planner_data JSONB,
  asset_generator_data  JSONB,
  lua_planning_data     JSONB,
  task_generator_data   JSONB,
  originality_scanner_data JSONB
)
```

### Build Order for Features

1. **Phase 1**: Core AI pipeline + UI (complete)
2. **Phase 2**: PostgreSQL + Prisma + user auth
3. **Phase 3**: Export functions (PDF, Markdown, GitHub)
4. **Phase 4**: Real Roblox API + trend data
5. **Phase 5**: Analytics dashboard + heat maps
6. **Phase 6**: Team collaboration + voting

---

## Architecture

```
roblox-venture-scout/
├── app/
│   ├── api/
│   │   └── analyze/route.ts    # OpenAI API route
│   ├── library/page.tsx        # Saved audits
│   ├── layout.tsx
│   ├── page.tsx                # Main dashboard
│   └── providers.tsx
├── components/
│   ├── audit/
│   │   ├── sections/           # 18 section components
│   │   ├── AuditForm.tsx
│   │   ├── AuditReport.tsx
│   │   ├── SectionWrapper.tsx
│   │   └── VerdictCard.tsx
│   ├── layout/
│   │   └── Navbar.tsx
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── openai.ts
│   └── utils.ts
├── prisma/
│   └── schema.prisma
├── prompts/
│   └── analysis.ts             # AI system prompt
├── store/
│   └── useAuditStore.ts        # Zustand store
└── types/
    └── audit.ts                # TypeScript types
```
