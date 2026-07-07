# Liquid Glass Dashboard — portfolio

A bilingual (EN/VI) personal portfolio styled as a "mission control" dashboard
with Apple Liquid Glass surfaces: crystal-clear droplet panels floating over a
drifting aurora, a working music player, a WebGL globe, and dark/light themes.

Design spec and implementation plan live in
[`docs/superpowers/specs/`](docs/superpowers/specs/).

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run test     # vitest (33 tests)
npm run build    # static export → out/
```

Deploys anywhere static (GitHub Pages, Vercel, Netlify): serve `out/`.

## Editing content

- **Structured data** — everything on the dashboard, experience timeline,
  skills, achievements, activity feed: [`data/*.ts`](data/). Every user-facing
  string is `{ en, vi }`; TypeScript + the data-integrity tests fail if a
  translation is missing.
- **Long-form write-ups** — [`content/{blog,architecture,projects}/`](content/):
  `slug.en.md` (frontmatter + body) paired with `slug.vi.md` (body). Blog and
  architecture articles appear automatically; project write-ups attach to the
  matching slug in `data/projects.ts`.
- **Dashboard stats** — article count and technology count are computed at
  build time; only "years experience" is hand-set in `data/profile.ts`.

## TODOs before publishing

- [ ] `data/profile.ts` — real LinkedIn URL, verify `yearsExperience`
- [ ] `data/experience.ts` — verify engagement dates (marked with TODO)
- [ ] `public/audio/` — replace generated ambient loops with licensed
      royalty-free tracks and update the credit in `data/tracks.ts`
- [ ] `public/resume.pdf` — confirm it is the latest version

## Architecture notes

- Next.js 15 App Router, static export, Tailwind v4, Zustand, cobe, vitest.
- The droplet recipe is one CSS class (`.glass` in `app/globals.css`) applied
  via `components/glass/GlassCard.tsx`. Performance rule: exactly one
  `backdrop-filter` per card — small inner elements fake glass with gradients.
- One `<audio>` element (`components/player/AudioEngine.tsx`) lives in the
  persistent shell, so music survives navigation. The Now Playing card and the
  bottom player bar are two views of the same Zustand store.
- Locale is a client-side context persisted to `localStorage` — no route
  prefixes. Theme via `next-themes` (class strategy, dark default).
- `prefers-reduced-motion` disables the aurora drift, globe rotation,
  equalizer, and cursor-tracked specular highlights.
