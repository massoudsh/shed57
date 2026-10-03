# Shed 57 — Next.js application (`web/`)

Production site for [massoud.dev](https://massoud.dev): **Next.js 15 App Router** with the trippy visual system. Astro is **removed** from the runtime path (no `astro.config`, no `src/pages/*.astro`).

## Commands

From repository root:

```bash
npm ci
npm ci --prefix web
npm run dev    # http://localhost:3000
npm run build
npm run start
```

## Content & assets

| Resource | Path |
|----------|------|
| Blog (Markdown) | `src/content/blog/` (`web/lib/blog.ts`) |
| Authors | `src/content/authors/` (`web/lib/authors.ts`) |
| Legal / terms MD | `content/terms/` |
| Trippy / landing / runbook CSS | `src/assets/styles/` → `web/styles/legacy` symlink |
| Static files | `public/` → `web/public` symlink |

## Cutover decisions (vs Astro)

| Area | Decision |
|------|----------|
| Framework | Next.js 15 App Router + React 19; Astro/UnoCSS/astro-pure removed |
| Styles | Tailwind 4 utilities + preserved custom CSS (trippy/landing/runbook/vibefarsi) |
| Content | Gray-matter + Zod loaders (not Astro content collections) |
| Search | In-app markdown search API (Pagefind not ported) |
| i18n | FA primary + `/en` homepage only (same as Astro) |
| Comments | Waline left out of Next shell (disabled in Astro config too) |
| Deploy | Port **3000**, Dockerfile standalone `node web/server.js` |
| Motion | Framer Motion on landing hero reveals |

## Routes ported

Home FA/EN, blog + tags + archives, writers, about, projects, voice, drawings, portrait, trips, fashion, runbook, framework, partners-handbook, donate, links, sponsorship, terms, search, admin, auth login/logout, RSS, sitemap, robots, APIs (subscribe/unsubscribe/posts/tags/quote/site/projects/search).
