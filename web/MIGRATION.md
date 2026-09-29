# Shed 57 — Next.js (production)

The site runs on **Next.js 15 App Router** in this directory. Astro sources under `/src` remain as **content and legacy reference** (Markdown blog, terms MD, trippy CSS).

## Commands

```bash
cd web && npm install
npm run dev      # from repo root or web/
npm run build
npm run start
```

## Architecture

| Concern | Location |
|---------|----------|
| Pages & API | `web/app/` |
| Blog posts | `../src/content/blog/` |
| Styles (trippy) | `../src/assets/styles/` via symlink |
| Static assets | `../public/` via symlink |
| Prisma schema | `../prisma/` |
| Terms markdown | `../src/pages/terms/*.md` |

## Legacy Astro

Optional local preview of the old stack:

```bash
npm run dev:astro
npm run build:astro
```

Production Docker and root `npm run start` target Next.js only.
