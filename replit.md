# UniMatch

A premium university comparison platform — data-driven head-to-head comparisons, rankings, trending matchups, AI picks, and student profiles.

## Run & Operate

- `pnpm --filter @workspace/unimatch run dev` — run the frontend (port 22972)
- No backend required — fully static, hardcoded data

## Stack

- React 18 + Vite, TypeScript, Wouter routing
- Tailwind v4 (dark mode via `document.documentElement.classList.add("dark")` in main.tsx — NOT `@apply dark`)
- Framer Motion animations, Recharts radar chart, shadcn/ui components
- lucide-react icons

## Where things live

- `artifacts/unimatch/src/data/universities.ts` — 20 universities with full data schema
- `artifacts/unimatch/src/data/matchups.ts` — trending matchup definitions
- `artifacts/unimatch/src/pages/` — 7 pages: Home, Compare, Rankings, Trending, University, AiPicks, Dashboard
- `artifacts/unimatch/src/components/` — Nav, UniversitySelector, RadarChart, VoteWidget, MatchupCard, MetricBar, UniversityCard

## Architecture decisions

- Pure frontend, no API calls — all data is hardcoded TypeScript objects
- Tailwind v4 dark mode applied via JS class, not CSS `@apply dark` (which is invalid in v4)
- Wouter used instead of React Router for lightweight routing with `base` path support
- ComparePage reads `?a=` and `?b=` URL params so matchup cards can deep-link directly
- AiPicks uses a local scoring function to rank universities by user-selected goal/priority/location

## Product

- Homepage: hero with quick-compare widget, trending matchups, top schools preview
- Compare: head-to-head radar chart, metric bars (salary, tuition, ROI, etc.), strengths/weaknesses, vote widget
- Rankings: sortable/filterable table of 20 universities by 7 criteria
- Trending: live vote widget on hot matchup + 10 matchup cards
- University Profile: full stats, score breakdown, career outcomes, alumni, campus life
- AI Picks: 3-question wizard → personalized ranked school list
- Dashboard: saved schools, recent comparisons, quick actions

## User preferences

- No AI-sounding phrasing in copy — keep it direct and data-forward
- Dark mode only, premium/futuristic aesthetic

## Gotchas

- Tailwind v4 does NOT support `@apply dark` inside `@layer base` — use JS instead
- Port 22972 is assigned via workflow config; do not hard-code it in vite.config.ts
- `@workspace/api-client-react` is in package.json but should NOT be used — no backend

## Pointers

- See `pnpm-workspace` skill for monorepo structure
- See `react-vite` skill for Vite/React conventions
