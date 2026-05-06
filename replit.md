# Explorisity (formerly UniMatch)

A premium college & graduate program discovery platform. Tagline: *Explore · Compare · Decide.* Includes 1000+ undergrad universities (PA-heavy: Catholic, PASSHE, Penn State branches), 60 top US law schools, 60 elite MBA programs (US + Europe + Asia + Canada), and 60 US medical schools. Local-only profiles + follow system (no backend).

## Run & Operate

- `pnpm --filter @workspace/unimatch run dev` — run the frontend (port 22972)
- No backend required — fully static, hardcoded data

## Stack

- React 18 + Vite, TypeScript, Wouter routing
- Tailwind v4, **light theme** (HSL tokens defined in `index.css` `:root`; no `.dark` class applied)
- Framer Motion animations, Recharts radar chart, shadcn/ui components
- lucide-react icons

## Where things live

- `artifacts/unimatch/src/data/universities.ts` — flagship universities (full schema) + `build()` that hydrates the lightweight `Raw` entries from `universitiesMore.ts`
- `artifacts/unimatch/src/data/universitiesMore.ts` — 600+ raw university records (PA-heavy: PASSHE, Penn State branches, Catholic, etc.)
- `artifacts/unimatch/src/data/matchups.ts` — trending matchup definitions
- `artifacts/unimatch/src/data/lawSchools.ts` — 60 US law schools (T14 + extended), real LSAT/GPA/bar/BigLaw data
- `artifacts/unimatch/src/data/mbaPrograms.ts` — 60 MBA programs (M7 + extended US, plus INSEAD/LBS/HEC/Oxford/Cambridge/IMD/IIM/ISB/CEIBS/HKUST/NUS)
- `artifacts/unimatch/src/data/medSchools.ts` — 60 US MD programs with MCAT, NIH funding $, match rate, primary care %
- `artifacts/unimatch/src/lib/userStore.ts` — localStorage-backed profile + followed schools/users with custom-event sync; `SUGGESTED_USERS` mock list
- `artifacts/unimatch/src/pages/` — 12 pages: Home, Compare, Rankings, Trending, University, AiPicks, Dashboard, **LawRankings, MbaRankings, MedRankings, Profile, Contact**
- `artifacts/unimatch/src/components/` — **Nav** (hamburger drawer + sign-in modal), **RankingsTable** (reusable sortable/filterable/searchable with follow heart), UniversitySelector, RadarChart, VoteWidget, MatchupCard, MetricBar, UniversityCard

## Architecture decisions

- Pure frontend, no API calls — all data is hardcoded TypeScript objects
- Light theme is the only theme; do NOT add a `.dark` class. All colors use semantic Tailwind tokens (`bg-card`, `text-foreground`, `border-border`, etc.) — never hardcoded `bg-white/X` or `text-white`. Buttons sitting on `bg-primary` must use `text-primary-foreground` (white) for contrast.
- Wouter used instead of React Router for lightweight routing with `base` path support
- ComparePage reads `?a=` and `?b=` URL params so matchup cards can deep-link directly
- AiPicks uses a local scoring function to rank universities by user-selected goal/priority/location
- **Rankings use computed `prestigeScore` and `valueScore` (0–100), built in `build()`** from real signals (selectivity 30%, salary 20%, research 20%, tier 20%, employment 10% for prestige; salary-to-cost 40%, employment 20%, affordability 20%, tier floor 20% for value). The raw `ranking` field is kept for legacy/profile display but is NOT used for sorting — composite scores avoid mixing national/regional/LAC scales. Tiebreakers cascade: selectivity → salary → research.

## Product

- **Nav**: hamburger drawer (3-bar menu) on the left opens a left-side panel with grouped links (Browse / Rankings / Discover / About) and Sign In / Sign Out. Brand: **Explorisity** logo (Compass icon, violet→fuchsia→cyan gradient).
- **Sign in**: username-only modal — no password, no backend. Profile stored in localStorage.
- **Profile** (`/profile`): edit display name, bio, email, avatar color (8 swatches). Lists followed schools (across all 4 datasets — undergrad/law/MBA/med) and lets you follow 8 mock community users (`SUGGESTED_USERS`). Sign-out clears local profile.
- **Follow system**: heart button on every undergrad profile hero + every law/MBA/med ranking row. Pure-localStorage, per-browser. Custom event `explorisity:store` keeps multiple components in sync.
- **Contact** (`/contact`): mailto card pointing to `xjuju2k22@gmail.com` + 3 channel cards (general / bugs / features).
- Homepage: hero with quick-compare widget, trending matchups, top schools preview
- Compare: Verdict banner picks a winner with margin + 4 weighted reasons; winner from composite (prestige 30% + value 25% + satisfaction 20% + preference 15% + employment 10%). Radar, metric bars, strengths/weaknesses, vote widget.
- **Undergrad Rankings** (`/rankings`): sortable/filterable table by 7 criteria, default `prestigeScore` desc
- **Law School Rankings** (`/law`): 60 schools, columns for LSAT/GPA/accept/tuition/bar/BigLaw/clerkship/salary; tier filter (T14 / 15-25 / 26+)
- **Med School Rankings** (`/med`): 60 schools, columns for MCAT/GPA/accept/tuition/match/primary-care/NIH$/focus; filter by focus (Research / Primary Care / Balanced) + tier
- **MBA Program Rankings** (`/mba`): 60 programs, columns for GMAT/GPA/work-exp/accept/tuition/salary/signing/consulting/finance/tech/intl%; filter by region (US/Europe/Asia/Canada) + tier
- Trending: live vote widget on hot matchup + 10 matchup cards
- **University Profile (deep)**: hero (with Follow School button), Quick Facts strip, Admissions Profile, Financial Aid, Notable Programs, Academic Life, Research+Internships, Career Outcomes, Demographics, Student Life, Athletics, Campus & Lifestyle, Strengths/Weaknesses, Alumni, Score radar
- AI Picks: 3-question wizard → personalized ranked school list
- Dashboard: saved schools, recent comparisons, quick actions

### Extended depth fields (synthesized in `build()`)
Every university gets: `admissions`, `financial`, `academicLife`, `demographics`, `campus`, `studentLife`, `athletics`, `outcomes`, `programs`. Values derived **deterministically** from tier + id-hash + existing fields (so stable across renders). Realistic ranges per tier; public schools get demographic adjustments (more in-state, more Pell), international schools skip NCAA division. Optional Raw overrides supported: `founded`, `mascot`, `motto`, `conference`, `religious`.

**59 famous schools have hand-verified `founded`, `mascot`, `motto`, `conference` (and `religious` where applicable)** set inline in `universities.ts` raw[]: all 8 Ivies, MIT/Stanford/Caltech/CMU/JHU, Duke/Northwestern/Vanderbilt/Rice/UChicago/WashU/Emory/Georgetown/NYU/Notre Dame, top public flagships (Berkeley/UCLA/Michigan/UNC/UVA-tier/UT Austin/UIUC/Penn State/Wisconsin/Georgia Tech + 3 UCs), top LACs (Williams/Amherst/Swarthmore/Pomona/Wellesley/Bowdoin/Middlebury/Harvey Mudd/Trinity-CT), service academies (West Point/Annapolis), Minerva, and 12 international (Oxford/Cambridge/Imperial/UCL/LSE/Edinburgh/Toronto/McGill/UBC/Melbourne/Sydney/ANU). All other ~1000 schools fall back to deterministic hash synthesis (defensible per-tier ranges, not real-world values).

## User preferences

- No AI-sounding phrasing in copy — keep it direct and data-forward
- Light theme, premium/editorial aesthetic with subtle violet→cyan→magenta radial accents
- University counts in copy must be dynamic — read `universities.length`, never hardcode "20+"

## Gotchas

- Tailwind v4 does NOT support `@apply dark` inside `@layer base` — colors are tokenized in `:root` instead
- Port 22972 is assigned via workflow config; do not hard-code it in vite.config.ts
- `@workspace/api-client-react` is in package.json but should NOT be used — no backend
- The `bg-white/X` and `text-white` classes are reserved for elements sitting on the violet primary gradient (avatars, primary buttons via `text-primary-foreground`); never use them as default surface/text colors
- The api-server workflow is unrelated to this app and may show as failed — safe to ignore

## Pointers

- See `pnpm-workspace` skill for monorepo structure
- See `react-vite` skill for Vite/React conventions
