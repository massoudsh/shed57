# Content publishing workflow

The project currently has two places that could plausibly be a "post":

1. **Markdown/MDX content collection** — `src/content/blog/*.{md,mdx}`,
   defined in `src/content.config.ts`. This is what actually renders
   the public blog (`/blog`, `src/pages/api/posts.json.ts` via
   `getBlogCollection()`), including drafts, tags, hero images, RSS
   and sitemap.
2. **Prisma `Post` model** — `prisma/schema.prisma`. Currently only
   read by `/admin` (`src/pages/admin/index.astro`) for dashboard
   counters ("Total Posts", "Published Posts", recent posts list). It
   is **not** wired to the public blog at all today.

## Decision: source of truth

**Markdown/MDX content collections remain the single source of truth
for the public blog**, for now and for the foreseeable roadmap:

- Git-based drafts/history, works with the existing Astro static/SSR
  pipeline, RSS, sitemap, search (Pagefind) and reading-time plugin
  with zero extra plumbing.
- No admin UI currently writes MDX files, so there is no real
  "database-backed authoring" flow to replace it with yet.

The Prisma `Post` model is **not deprecated**, but it must not be
treated as a second, competing source of blog content. Its role is
scoped to future **admin/editorial tooling** (e.g. draft management,
scheduling, view counts) that, if built, should either:

- **(a) generate/sync MDX files** from DB-authored drafts (DB is a
  staging area, MDX in git is still what ships), or
- **(b) be used for a genuinely different content type** (e.g.
  comments, likes, page views — which it already correctly owns).

Until such an admin authoring flow is built, `/admin` dashboard
counters based on `Post` are cosmetic/placeholder and do not reflect
the live blog. This is called out directly in the admin dashboard
source as a code comment to avoid future confusion.

## Content lifecycle (MDX collection)

| Stage     | Mechanism                                                                 |
| --------- | -------------------------------------------------------------------------- |
| Draft     | `draft: true` in frontmatter — excluded from production via `getBlogCollection()` |
| Preview   | Run `npm run dev`/`npm run preview` locally; drafts render normally outside prod |
| Publish   | Set `draft: false` (or omit) and merge to `main`; `publishDate` controls sort order/RSS |
| Update    | Edit the file, bump `updatedDate`                                          |
| Archive   | No dedicated "archived" state yet for MDX; removing/renaming the file is the current mechanism |

## Guidance for future admin/API work

- New admin endpoints that create/edit "posts" should be explicit
  about **which** model they touch (MDX file vs. `Post` row) and must
  not silently assume the DB row is what the public site renders.
- If DB-backed authoring is built later, prefer option (a) above
  (DB → generated MDX) so the public blog keeps one rendering path.
- `Comment`, `Like`, `Tag`, `Category`, `SearchIndex` in Prisma are
  fine to build on directly — they are not duplicated elsewhere.
