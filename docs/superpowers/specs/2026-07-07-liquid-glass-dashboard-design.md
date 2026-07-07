# Liquid Glass Dashboard Portfolio — Design Spec

**Date:** 2026-07-07
**Status:** Approved pending user review
**Location:** `CV/dashboard/` — a new standalone project. The existing VS Code–style
portfolio in `CV/portfolio/` stays untouched.

## 1. What we're building

A personal portfolio/CV site for Eddie (Senior Backend Engineer, Ho Chi Minh City)
styled as a "mission control" dashboard, modeled on the reference screenshot:
persistent profile sidebar, stat cards, featured-project cards, activity feed,
skills bars, and a music player that really plays. Surfaces use **Apple Liquid
Glass** treatment — crystal-clear droplet panels floating over an animated aurora
background — not classic frosted glassmorphism.

### Decisions already made (brainstorming outcomes)

| Question | Decision |
|---|---|
| Relationship to existing portfolio | New separate project in `CV/dashboard/` |
| Site depth | Full multi-page site; dashboard is the homepage |
| Flavor widgets | Music player (real audio), activity feed (hand-curated), globe hero. **No** system-monitor strip |
| Stack | Next.js (App Router, static export) + Tailwind CSS |
| Language | Bilingual EN/VI with client-side toggle |
| Theme | Dark + light toggle; dark is the primary design target |
| Layout | "Faithful clone" — sidebar / main column / right rail + bottom player bar |
| Palette | Cyber violet `#8B5CF6` primary + pink `#EC4899` secondary on near-black `#08060F`; light theme = same accents on pale lavender/white |
| Content model | Option A: typed TS data files with `{ en, vi }` string pairs; long-form bodies as per-locale markdown |

## 2. Pages and routes

Single persistent shell (sidebar + player bar never unmount). Routes:

| Route | Page | Content |
|---|---|---|
| `/` | Dashboard | Hero, stats, featured projects, Now Playing, activity feed, top skills |
| `/about` | About Me | Bio, photo, quick-facts grid, what I'm looking for |
| `/experience` | Experience | Vertical timeline of roles/projects at InsightX, sourced from `CV/jobs/` notes |
| `/projects` | Projects | Filterable card grid (by tag: banking, gateway, AI/MCP…) |
| `/projects/[slug]` | Project detail | Problem → architecture → tech → results; markdown body per locale |
| `/architecture` | Architecture | Article cards: idempotency, event-driven, clean architecture write-ups |
| `/blog` | Blog / Notes | Markdown article list |
| `/blog/[slug]` | Article | Markdown reader |
| `/achievements` | Achievements | Certs / milestones grid |
| `/toolkit` | Toolkit | Full skill categories with bars |
| `/contact` | Contact | Email / LinkedIn / GitHub cards + resume PDF download |

Dashboard stat cards: *Years experience* and *Projects completed* are data-file
values; *Blog posts* and *Technologies* are **computed** at build time from real
content so they never lie.

## 3. Dashboard composition (layout A)

- **Sidebar (left, fixed)**: avatar card (name, title, "Available for work"
  badge) → nav (9 items above) → footer card with theme toggle + EN/VI switch.
- **Main column**: hero droplet (time-aware greeting, rotating quote, animated
  globe, chips: location / UTC+7 live clock / status) → 4 stat cards → featured
  projects (3 cards; tag chip, one-liner, tech chips, production-status bar;
  click → detail page) → music player bar (docked at column bottom).
- **Right rail**: Now Playing card (album art, animated equalizer) → Activity
  Feed (hand-curated entries with type-colored icons, "View all" expands) →
  Top Skills (4 gradient bars, "View all" → `/toolkit`).

### Responsive

- **≥1280px**: three columns as above.
- **Tablet**: right rail wraps below the main column (two columns → one + rail grid).
- **Mobile**: sidebar collapses to a hamburger sheet; player bar stays docked
  bottom (above a slim tab bar with Dashboard / Projects / Blog / Contact).

## 4. Visual design — Liquid Glass

The defining requirement. Panels must read as **water droplets resting above the
interface**, not frosted glass.

### Aurora background (the light source)

Fixed full-viewport layer behind everything: 4–5 large radial-gradient glow
blobs (violet, pink, blue) on near-black, drifting slowly via CSS transforms
(60–120 s loops). Clear glass over a void is invisible — this layer is
load-bearing. Light theme: same blobs at pastel intensity over `#F7F5FC`.

### Droplet recipe (`GlassCard` component)

- Radius 28–36 px; padding-level transparency ≤ 7% white (crystal-clear, never milky).
- `backdrop-filter: blur(9px) saturate(190%) brightness(1.08)`.
- Inset shadows: bright specular rim on the top edge, faint refraction lines on
  left/right, internal caustic pool near the bottom.
- `::before` specular sweep (radial highlight, top) + `::after` colored caustic
  glow hugging the bottom curve.
- Outer shadows: deep soft ambient (`0 18px 38px -14px rgba(0,0,0,.65)`) so
  droplets float.
- **Refraction (progressive enhancement)**: an SVG `feDisplacementMap` filter
  referenced from `backdrop-filter: url(#lens)` gives true edge
  magnification/distortion in Chromium; Safari/Firefox get the recipe above as
  graceful fallback. Feature-detected at runtime.
- **Dynamic light**: a `pointermove` listener updates CSS custom properties
  (`--mx`, `--my`) on the shell; each card's specular highlight subtly follows
  the cursor. Disabled for `prefers-reduced-motion` and on touch devices.
- **Performance rule**: exactly one `backdrop-filter` layer per card — no
  nested glass-on-glass. Small elements inside cards (chips, nav pills, bars)
  fake glass with plain gradients + inset shadows, no backdrop-filter.

### Explicitly avoided

Opaque frosted panels, heavy white overlays, flat transparent cards,
Windows Fluent acrylic, old-school glassmorphism.

### Typography & tokens

- Sans: Inter (UI) + JetBrains Mono (numbers, chips, code).
- All colors as CSS variables under `:root` / `.light`, consumed by Tailwind
  (`hsl(var(--…))` pattern) so the theme toggle is one class flip on `<html>`.

## 5. Technical architecture

Next.js 15 App Router, **static export** (`output: 'export'`) — deployable to
GitHub Pages/Vercel/any static host. TypeScript strict. Tailwind CSS.
Zustand for client state. Vitest + React Testing Library.

```text
dashboard/
├── app/
│   ├── layout.tsx            # aurora bg + Shell (sidebar, player bar) + providers
│   ├── page.tsx              # dashboard
│   ├── about/ experience/ architecture/ achievements/ toolkit/ contact/
│   ├── projects/page.tsx  projects/[slug]/page.tsx
│   └── blog/page.tsx      blog/[slug]/page.tsx
├── components/
│   ├── glass/GlassCard.tsx   # the droplet primitive (+ LensFilter SVG defs)
│   ├── layout/               # Sidebar, PlayerBar, MobileNav, AuroraBackground
│   ├── dashboard/            # Hero, Globe, StatCard, FeaturedProjects,
│   │                         # NowPlaying, ActivityFeed, TopSkills
│   └── shared/               # Timeline, SkillBar, TechChip, MarkdownBody…
├── data/                     # profile.ts, projects.ts, experience.ts, skills.ts,
│   │                         # activity.ts, achievements.ts, quotes.ts, tracks.ts
│   └── i18n.ts               # LocalizedString type + ui strings dictionary
├── content/                  # long-form markdown: blog/, projects/, architecture/
│   └── <slug>.en.md / <slug>.vi.md
├── lib/                      # content loader (fs at build), locale ctx, utils
├── store/usePlayerStore.ts   # playback state (Zustand)
├── public/audio/             # 2–3 royalty-free tracks (+ cover art)
└── docs/superpowers/specs/   # this spec + implementation plan
```

### Data & i18n model

```ts
type LocalizedString = { en: string; vi: string };
```

- Every user-facing string in `data/*.ts` is a `LocalizedString` — the compiler
  enforces complete translations.
- Long-form bodies: `content/**/<slug>.{en,vi}.md` with shared frontmatter
  (title per-locale, date, tags, cover gradient). Loaded with `fs` at build
  time; both locales embedded in the page so switching is instant.
- Locale: React context + `localStorage` persistence, default `en`. No route
  prefixes (decision: Option A). UI chrome strings live in `data/i18n.ts`.
- Theme: class strategy (`next-themes`), default dark, persisted.

### Music player

- `usePlayerStore` (Zustand) owns: track index, playing, position, volume;
  a single `<audio>` element lives in the persistent shell so playback
  survives navigation.
- Controls: play/pause, prev/next, seek, volume, track list. Now Playing card
  and PlayerBar are two views of the same store.
- Tracks: 2–3 royalty-free lo-fi/focus tracks (source during implementation —
  e.g. Pixabay Music, CC0), credited on the Contact/About page.
- No autoplay (browser policy); equalizer animation runs only while playing.

### Globe

[cobe](https://github.com/shuding/cobe) (~5 KB WebGL globe) in the hero,
violet-tinted with a marker on Ho Chi Minh City, slow auto-rotation.
Falls back to the static glass-sphere CSS rendering (from the mockup) when
WebGL is unavailable or `prefers-reduced-motion`.

## 6. Error handling & resilience

- **Audio fails to load** → player shows a disabled state with track name
  struck through; no crash, next/prev skip over broken tracks.
- **WebGL unavailable** → CSS globe fallback (above).
- **`prefers-reduced-motion`** → aurora static, globe static, cursor-specular
  off, equalizer replaced by a static icon.
- **Missing markdown locale file** → build warns and falls back to EN body
  (never a 404 for a translated shell).
- **Unknown route** → styled glass 404 with a "back to dashboard" droplet.

## 7. Testing

- **Data integrity tests** (highest value): every data record has non-empty
  `en` and `vi`; every project slug has matching markdown pair or EN fallback;
  computed stats > 0; activity feed dates parse.
- **Store tests**: player state transitions (play/pause/next wraps, seek bounds).
- **Component smoke tests**: GlassCard renders children; Sidebar marks active
  route; locale toggle swaps visible strings; theme toggle flips class.
- **Build gate**: `next build` (static export) must pass — it exercises the
  content loader for every page.

## 8. Out of scope (YAGNI)

- Live GitHub activity, analytics dashboards, real system metrics
- CMS/admin UI — content edits are code/markdown edits
- Comments, likes, view counters
- Locale-prefixed URLs / SEO-per-locale (EN is the indexed language)
- The system-monitor strip from the reference (explicitly dropped)

## 9. Milestones

1. **Foundation**: scaffold, tokens, aurora background, GlassCard, shell
   (sidebar + player bar chrome), theme + locale providers.
2. **Dashboard**: hero + globe, stats, featured projects, right rail, working
   music player.
3. **Inner pages**: projects (+details), experience, blog, architecture, about,
   toolkit, achievements, contact; content written from `CV/jobs/`.
4. **Polish**: SVG lens refraction, cursor specular, light theme pass,
   responsive/mobile nav, reduced-motion, tests green, static export verified.
