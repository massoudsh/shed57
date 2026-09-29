# Astro → Next.js migration (Shed 57)

This directory is the **Next.js App Router** target for [massoud.dev](https://massoud.dev). It reuses repo-root content and assets while porting the **modern trippy** visual system (aurora atmosphere, liquid borders, landing hero).

## Run locally

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000 (Persian home), http://localhost:3000/en (English home).

## What is migrated

| Area | Status |
|------|--------|
| Trippy / landing / VibeFarsi CSS | Reused from `../src/assets/styles/` via symlink |
| Static assets (`public/`) | Symlink to repo root `public/` |
| Blog posts | Read from `../src/content/blog/` |
| Home (FA + EN), blog index/post, about | Implemented |
| Theme toggle (light/dark) | Client toggle + `localStorage` |
| Remaining sections (voice, admin, APIs, search, RSS) | Still on Astro at repo root |

## Cutover plan

1. Port API routes (`/api/*`, Prisma, JWT admin) to `web/app/api`.
2. Move remaining pages from `src/pages/` to App Router segments.
3. Replace Pagefind search with a Next-compatible static index or server search.
4. Point production start script to `web` (`next start`) and retire `astro build`.
5. Update `Dockerfile` / Arvan deploy docs for Next standalone output.

## Design note

“Trippy” here means the existing Shed 57 psychedelic-emerald aesthetic (`trippy.css`, `landing.css`), not a generic template. New UI should extend those tokens (`--trippy-emerald`, `.trippy-liquid`, etc.) rather than replacing them.
