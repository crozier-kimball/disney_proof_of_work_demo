# Iron Triangle

AI-augmented production health dashboard inspired by Disney/Marvel visual language.

The app unifies the Iron Triangle dimensions for studio production tracking:
- Cost Variance (%)
- Schedule Adherence
- Quality Index

It includes:
- Arc Reactor radar visualization with interactive axis drill-down
- Production selector and period context controls
- JARVIS panel with local typewriter briefing logic (pre-Copilot integration)

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Recharts

## Local development

```bash
npm install
npm run dev
```

Default dev URL: `http://localhost:5173`

## Quality checks

```bash
npm run lint
npm run build
```

## Environment setup

Copy `.env.example` to `.env` and fill values as needed:

```bash
cp .env.example .env
```

Environment variables:
- `VITE_COPILOT_ENDPOINT` - Copilot Studio HTTP endpoint (used in Phase 10)
- `VITE_BASE_PATH` - optional public base path for static hosting (defaults to `/`)

## Deployment

### Option A: Vercel (recommended)

1. Import repository in Vercel
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add environment variables from `.env.example` if needed

### Option B: GitHub Pages

Set `VITE_BASE_PATH` before build so assets resolve correctly for your repo path.

Example (PowerShell):

```powershell
$env:VITE_BASE_PATH="/<repo-name>/"
npm run build
```

Then publish the `dist/` folder with your preferred GitHub Pages flow.

## Current phase snapshot

- Phase 0-8 complete (through visual polish and motion controls)
- Phase 9 in progress (README + deployment packaging)
- Phase 10 pending (Copilot Studio integration)
