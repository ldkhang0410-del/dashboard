# Liquid Glass Dashboard — Implementation Plan

Companion to `2026-07-07-liquid-glass-dashboard-design.md`. Milestone order below;
each step ends with the app building (`npm run build`) and tests green.

## Step 1 — Scaffold & foundation
- Manual scaffold (create-next-app refuses non-empty dirs): `package.json`,
  `tsconfig.json`, `next.config.mjs` (`output: 'export'`), Tailwind v4 via
  `@tailwindcss/postcss`, `vitest.config.ts`.
- `app/globals.css`: color tokens as CSS variables under `:root`(dark default)
  and `.light`; `.glass` droplet recipe (28–36px radius, ≤7% white overlay,
  blur+saturate backdrop, specular rim insets, `::before` gloss, `::after`
  caustic); aurora keyframes; reduced-motion overrides.
- `components/layout/AuroraBackground.tsx` — fixed layer, 5 drifting blobs.
- `components/glass/GlassCard.tsx` — polymorphic droplet primitive.
- Providers in `app/layout.tsx`: `next-themes` (class, default dark) +
  `LocaleProvider` (React context, localStorage `locale`, default `en`).
- Shell: `Sidebar` (avatar card, nav, theme/locale footer), `PlayerBar`,
  `MobileNav`; grid layout `sidebar | content` with player docked.

## Step 2 — Data layer
- `lib/i18n.ts`: `LocalizedString`, `useLocale()`, `t()` helper, UI strings.
- `data/`: `profile.ts`, `projects.ts` (3 featured + more), `experience.ts`,
  `skills.ts`, `activity.ts`, `achievements.ts`, `quotes.ts`, `tracks.ts` —
  content sourced from `CV/jobs/` audits (Porsche Bank .NET payment platform,
  CTI Go/blockchain gateway, MCP code-knowledge server). Honest claims only —
  the audits' caveats (e.g. "led/primary engineer", no-tests gap on CTI) are
  respected in wording.
- `content/**/*.{en,vi}.md` + `lib/content.ts` (fs at build, gray-matter).

## Step 3 — Dashboard
- `Hero` (greeting by local time, quote rotation, chips w/ live UTC+7 clock),
  `Globe` (cobe, HCMC marker, CSS fallback), `StatCard` ×4 (2 computed),
  `FeaturedProjects`, `NowPlaying`, `ActivityFeed`, `TopSkills`.
- `store/usePlayerStore.ts` + single `<audio>` element in shell;
  tracks in `public/audio/` (royalty-free, credited; placeholder generated
  loops if sourcing fails, marked for replacement).

## Step 4 — Inner pages
`/about`, `/experience` (timeline), `/projects` (+`[slug]` detail),
`/architecture`, `/blog` (+`[slug]`), `/achievements`, `/toolkit`, `/contact`,
styled 404. All static-params generated from data/content.

## Step 5 — Polish & verification
- Light theme pass, responsive breakpoints, `prefers-reduced-motion`,
  SVG lens filter enhancement, cursor specular.
- Vitest: data integrity (all `{en,vi}` non-empty, slugs ↔ markdown pairs,
  computed stats sane), player store transitions, GlassCard/locale smoke.
- `npm run build` static export green; commit per milestone.
