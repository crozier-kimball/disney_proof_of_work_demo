---
date: 2026-04-23
tags: [job-search, proof-of-work, disney, react, plan]
status: active
related: ["[[temp-2026-04-23-disney-ai-product-owner]]", "[[2026-04-23-disney-proof-of-work-brief]]", "[[Lysette Lopez]]"]
last_updated: "[[2026-04-23]]"
---

# Iron Triangle — App Plan

**Product:** Iron Triangle — AI-augmented production health dashboard  
**AI assistant:** JARVIS  
**Audience:** Disney Studio Production Technology hiring team  
**Pitch:** A production finance tool that unifies the Iron Triangle (cost, schedule, quality) into a single visual — powered by a JARVIS layer that reads the data and briefs the user on what it means.

---

## Context

Disney's Studio Production Technology role requires React fluency, financial domain knowledge, AI-native development, and Copilot Studio experience. This proof-of-work closes all four gaps in one artifact. The arc reactor / Iron Triangle metaphor connects to Marvel (Disney IP), maps to the classic PM constraint triple, and gives the app a visual signature that's memorable and defensible in an interview.

---

## JTBD

**User:** Production finance executive or production accountant at a major studio  
**Job:** Get a clear picture of production health across cost, schedule, and quality — without reading a full cost report  
**Outcome:** Know where to focus, have language to communicate status upward, catch risks before they become problems  
**AI augmentation:** JARVIS confirms what the chart shows, surfaces cross-axis relationships and staging context not visible from numbers alone, refreshes when the user changes filters

---

## Design Language

| Token | Value |
|-------|-------|
| Background | `#0a0f1a` (near-black, blue-tinted) |
| Primary accent | `#00d4ff` (arc reactor cyan) |
| Panel background | `#1a2744` (dark navy) |
| Healthy | `#00ff88` (green glow) |
| At risk | `#ffaa00` (amber) |
| Critical | `#ff4444` (red) |
| Text | `#e0f0ff` (blue-white) |
| Font | Inter (clean, technical) |

Radar chart = arc reactor visual. Three axes glow in their RAG color. Subtle pulse animation. JARVIS panel renders text with typewriter effect — holographic HUD aesthetic.

---

## Mock Data — 3 Productions

Designed to tell three different health stories and make the JARVIS commentary interesting:

| Production | Cost | Schedule | Quality | Story |
|------------|------|----------|---------|-------|
| Project Asgard | 🔴 Over | 🟡 Slipping | 🟢 Stable | Cost + schedule correlated — reshoot pressure |
| Project Bifrost | 🟢 Under | 🟢 Ahead | 🟢 Healthy | Clean — boring but needed for contrast |
| Project Mjolnir | 🟢 Under | 🟢 Ahead | 🔴 Struggling | Quality is the leading indicator to watch — the interesting case |

**Axis score calculations:**
- **Cost health (0–100):** `100 - (variance% × 5)` — on budget = 100, 10% over = 50, 20% over = 0  
  - *Week view:* variance vs expected spend-to-date at the active `weekNumber` (from `timeline`).  
  - *Month view:* same formula using the last week in the active 4-week month bucket.
- **Schedule health (0–100):** Based on days behind relative to total project duration; 4 days behind on a 14-week project ≈ 90  
  - *Week / month:* uses `daysAheadBehind` from `timeline` (single week vs averaged over the month window).
- **Quality health (0–100):** First-pass acceptance rate — `(approved / submitted) × 100`  
  - *Week / month:* uses `acceptanceRate` from `timeline` (single week vs averaged over the month window).

---

## Data Model

```typescript
// src/types/production.ts

interface Department {
  name: string
  budget: number
  actual: number
  committed: number
}

interface Milestone {
  name: string
  planned: string       // ISO date
  actual: string | null
  status: 'complete' | 'delayed' | 'projected'
}

interface Deliverable {
  id: string
  name: string
  status: 'approved' | 'in-revision' | 'pending'
  revisionCycles: number
  submittedDate: string | null
}

interface TimelinePoint {
  week: number
  date: string
  phase: 'Pre-Production' | 'Production' | 'Post-Production'
  budgetSpentToDate: number
  daysAheadBehind: number
  acceptanceRate: number | null
}

interface Production {
  id: string
  name: string
  phase: 'Pre-Production' | 'Production' | 'Post-Production'
  weekNumber: number
  totalWeeks: number
  budget: {
    total: number
    departments: Department[]
  }
  schedule: {
    milestones: Milestone[]
    daysAheadBehind: number  // negative = behind
  }
  quality: {
    deliverables: Deliverable[]
    weeklyAcceptanceRate: number[]  // 7-week trend
  }
  timeline: TimelinePoint[]  // extended history for week/month slicing
}
```

---

## Component Tree

```
App
├── Header
│   ├── Logo (arc reactor mark + "Iron Triangle" wordmark)
│   ├── ProductionSelector (dropdown — 3 productions)
│   └── PeriodFilter (Week / Month toggle, or week number slider)
│
├── JarvisPanel                          ← always-on AI layer
│   ├── StatusBadge ("JARVIS ONLINE")
│   ├── SummaryText (typewriter render)
│   ├── HighlightsList (2–3 bullets)
│   └── PitfallsList (2–3 bullets)
│
├── ArcReactorChart                      ← center of page
│   ├── RadarChart (Recharts)            ← 3 axes, glow per RAG color
│   ├── AxisLabels (Cost / Schedule / Quality)
│   └── AxisScores (numeric, colored)
│
├── DrillDownPanel (renders on axis click)
│   ├── CostDrillDown
│   │   └── DepartmentTable (budget, actual, committed, variance, variance%)
│   ├── ScheduleDrillDown
│   │   └── MilestoneTimeline (planned vs actual, status badge)
│   └── QualityDrillDown
│       ├── DeliverableLog (table: status, revision cycles)
│       └── AcceptanceRateTrend (sparkline, 7-week)
│
└── Footer ("Built with Cursor + Copilot Studio · Crozier Kimball")
```

---

## JARVIS Integration — Copilot Studio

**Flow design:**
1. React app POSTs to Copilot Studio HTTP trigger endpoint
2. Payload: `{ production, weekNumber, scores: { cost, schedule, quality }, filterContext }`
3. Copilot flow composes a prompt, calls Azure OpenAI
4. Returns: `{ summary: string, highlights: string[], pitfalls: string[], generatedAt: string }`
5. App renders response with typewriter effect in JarvisPanel

**`useJarvis` hook:**
- Takes: current production data + active filter state
- Returns: `{ summary, highlights, pitfalls, loading, error }`
- Re-fetches when production or filter changes (JARVIS refreshes on context change)
- Graceful fallback: if Copilot endpoint unavailable, shows template-based summary from local data

**Copilot prompt includes:**
- All three axis scores + raw numbers
- Staging context (week 7 of 14 = mid-production, not early)
- Cross-axis signal check (cost + schedule both red = correlated risk)
- Instruction: brief the user in executive language — confirm what the chart shows, surface what it doesn't

---

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Vite + React 18 + TypeScript | Fast scaffold, industry standard |
| Charts | Recharts | Clean React integration, RadarChart built-in |
| Styling | Tailwind CSS | Rapid design system implementation |
| Animation | Framer Motion | Radar pulse, typewriter effect, panel transitions |
| Data | Local JSON (`src/data/productions.json`) | No backend needed for POW |
| AI | Copilot Studio HTTP flow → Azure OpenAI | Real integration, not mocked |
| Hosting | GitHub Pages or Vercel (free) | Public URL for submission |

---

## Project Structure

```
disney-iron-triangle/
├── CLAUDE.md                  ← agent-building template (NOT MVJ CLAUDE.md)
├── PLAN.md                    ← this file, moved here
├── README.md                  ← what it is, why it exists, how to run
├── .env.example               ← COPILOT_ENDPOINT= placeholder
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── data/
│   │   └── productions.json
│   ├── types/
│   │   └── production.ts
│   ├── components/
│   │   ├── Header/
│   │   ├── JarvisPanel/
│   │   ├── ArcReactorChart/
│   │   └── DrillDown/
│   │       ├── CostDrillDown.tsx
│   │       ├── ScheduleDrillDown.tsx
│   │       └── QualityDrillDown.tsx
│   ├── hooks/
│   │   ├── useProductionData.ts
│   │   └── useJarvis.ts
│   └── services/
│       └── copilot.ts
└── loom/
    └── demo-walkthrough.md    ← Loom link + narration notes
```

---

## Build Order (Cursor)

1. Scaffold Vite + React + TypeScript + Tailwind
2. Define types (`production.ts`) and write mock data JSON
3. Build `ArcReactorChart` — get the radar rendering with correct colors
4. Build `Header` with production selector and filter
5. Build `DrillDown` panels — Cost first (most important), then Schedule, then Quality
6. Wire up `useProductionData` hook + filter state
7. Build `JarvisPanel` shell with typewriter animation (static text first)
8. Wire `useJarvis` hook + Copilot Studio endpoint
9. Polish: glow effects, pulse animation, responsive layout
10. README + deploy to GitHub Pages

---

## Execution Progress (Living)

Use this section to track actual implementation progress across sessions.

- [x] Phase 0: Project operating structure initialized (`.tmp/`, `tools/`, `workflows/`, `session-logs/`)
- [x] Phase 1: Scaffold Vite + React + TypeScript + Tailwind
- [x] Phase 2: Define types and place source-of-truth data in `src/data/productions.json`
- [x] Phase 3: Build `ArcReactorChart`
- [x] Phase 4: Build `Header` with production selector + filter
- [x] Phase 5: Build drill-down panels (Cost, Schedule, Quality)
- [x] Phase 6: Wire `useProductionData` and shared filter state
- [x] Phase 7: Build `JarvisPanel` UI with typewriter animation (local/static first)
- [x] Phase 8: Polish visuals and responsive behavior
- [x] Phase 9: README and deployment configuration
- [ ] Phase 10: Copilot Studio integration layer (separate exploration stream)
- [x] Scope add-on: Week/Month timeline slicing using extended mock data

---

## Validation Checklist

**Setup**
- [ ] `npm run dev` serves without errors
- [x] TypeScript compiles clean (`npm run build`)
- [x] No API keys in source (env vars only, `.env.example` committed)

**Core functionality**
- [x] Radar chart renders with all 3 axes and correct RAG colors
- [x] Clicking an axis opens the correct drill-down panel
- [x] Production selector switches data across all components
- [x] Filter changes trigger JARVIS panel refresh (includes Week/Month timeline slicing)

**JARVIS**
- [ ] Copilot Studio endpoint returns a structured response
- [x] Typewriter effect plays on new JARVIS output
- [ ] Fallback renders if endpoint is unavailable
- [x] Highlights and pitfalls render as separate lists

**Polish**
- [x] Radar has subtle pulse animation
- [ ] Layout holds at 1280px and 1920px
- [ ] No console errors in production build

**Packaging**
- [ ] Public GitHub repo, clean commit history
- [x] README explains the product, how to run it, tech stack
- [ ] Loom link accessible and embedded in README
- [ ] Submission package ready: resume + LinkedIn + GitHub URL

---

## Submission Package

Lysette gets: **one GitHub URL**.  
The repo README contains the product description, live demo link (GitHub Pages/Vercel), and embedded Loom walkthrough. Single link covers everything.

Loom narration beats:
1. Show the arc reactor / radar chart — name the Iron Triangle metaphor
2. Switch productions — show JARVIS refreshing
3. Click into a drill-down — show the variance detail
4. Trigger a JARVIS summary — narrate the AI workflow (Copilot Studio)
5. Close: "Built in Cursor using Claude — same workflow Disney wants in this role"

---

## Context for Next Session

Move this file to: `[project root]\PLAN.md`  
Agent CLAUDE.md: use the agent-building template, not MVJ  
Build tool: Cursor  
Copilot Studio: real integration, user has Premium  
Theater background: lead actor, 3 shows + Hamlet (HS) — can reference in Loom narration
