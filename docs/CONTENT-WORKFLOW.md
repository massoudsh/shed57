# Content publishing workflow

The project has two places that could plausibly be a "post":

1. **Markdown on disk** — `src/content/blog/*.{md,mdx}`, loaded by
   `web/lib/blog.ts`. This renders the public blog (`/blog`, RSS,
   sitemap, `/api/posts`, search).
2. **Prisma `Post` model** — `prisma/schema.prisma`. Used by `/admin`
   for dashboard counters and sample CMS rows. It is **not** what the
   public blog renders today.

## Source of truth

**Markdown in git remains the single source of truth for the public blog.**

- Drafts: `draft: true` in frontmatter (excluded in production).
- Publish: merge to `main` with `publishDate` in frontmatter.
- New posts: add a file under `src/content/blog/`.

Prisma `Post` is for future admin/editorial tooling (newsletter,
comments, analytics) — not a second public blog unless you explicitly
build a sync pipeline (DB → Markdown).

## Admin dashboard note

`/admin` Prisma post counts do not reflect MDX/Markdown posts. That is
intentional until a unified authoring flow exists.
