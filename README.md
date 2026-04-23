# Iron Triangle

AI-augmented production health dashboard for studio finance and production executives.

**[Live Demo](https://disney-proof-of-work-demo.vercel.app)** · **[Walkthrough](https://www.loom.com/share/6f855061d6e3478fb451944dd6a2de8e)**

---

## What it is

Iron Triangle unifies the three dimensions of production health — cost, schedule, and quality — into a single radar visualization. JARVIS, an AI analyst layer powered by Claude, reads the data and briefs the user in executive language: what the chart shows, what it doesn't, and where to focus.

Built as a proof-of-work for Disney Studio Production Technology. The arc reactor / Iron Triangle metaphor connects to Marvel IP and maps directly to the classic PM constraint triple.

---

## Features

- **Arc Reactor radar chart** — three axes glow in RAG color (green / amber / red) with a pulse animation
- **Interactive drill-downs** — click any axis to open department-level cost variance, milestone timeline, or quality acceptance rate detail
- **Production selector** — switch between three productions, each telling a different health story
- **Week / Month period filter** — timeline-aware score calculations change as you move through the production window
- **JARVIS briefing panel** — real AI responses via Claude Haiku, with typewriter render effect. Surfaces cross-axis correlations and trend direction, not just current scores. Falls back to template logic if the API is unavailable.

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 + TypeScript + Vite |
| Charts | Recharts (RadarChart) |
| Styling | Tailwind CSS |
| AI | Claude Haiku 4.5 via Anthropic API |
| Serverless | Vercel edge function (`/api/jarvis`) |
| Data | Mock JSON — three productions with full timeline history |

---

## Local development

```bash
npm install
cp .env.example .env
# add your ANTHROPIC_API_KEY to .env
npm run dev
```

JARVIS falls back to template-based summaries locally (Vite doesn't run serverless functions). To test the full AI integration locally:

```bash
npm install -g vercel
vercel dev
```

---

## Environment variables

| Variable | Purpose |
|----------|---------|
| `ANTHROPIC_API_KEY` | Anthropic API key — powers JARVIS briefings |
| `VITE_BASE_PATH` | Optional base path for static hosting (defaults to `/`) |

---

## Deployment

Deployed on Vercel. Import the repo, add `ANTHROPIC_API_KEY` as an environment variable, and deploy. Vercel auto-detects Vite and the `api/` serverless function directory.

---

## The three productions

| Production | Story |
|------------|-------|
| Project Asgard | Cost and schedule both stressed — correlated reshoot pressure |
| Project Bifrost | Clean across all three axes — the contrast case |
| Project Mjolnir | Under budget and ahead of schedule, but quality is the leading risk signal |

---

*Built by Crozier Kimball*
