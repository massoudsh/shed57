# Shed 57 — سوله ۵۷

A personal weblog rebuilt from scratch: Next.js App Router, liquid-glass surfaces,
and a deliberately small set of sections.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, static output) |
| Language | TypeScript |
| Content | Markdown files in `content/posts` |
| Styling | Hand-written CSS (no framework) |
| Deploy | Node standalone / Docker |

## Sections

- `/` — hero and the three latest posts
- `/blog` — all posts
- `/blog/[slug]` — a single post
- `/concepts` — a living glossary: words used across the writing, redefined together
- `/concepts/[slug]` — one concept, optionally with an image or an audio piece
- `/about` — short introduction

Sections are meant to be added one at a time. To add one, create a folder under
`app/` and a link in `lib/site.ts`.

## Writing a post

Create `content/posts/<slug>.md`:

```md
---
title: 'عنوان'
description: 'توضیح کوتاه'
date: '2026-12-11'
tags: ['یادداشت']
draft: false
---

متن نوشته…
```

The post appears in the list, sitemap, and RSS-free static output automatically.
Set `draft: true` to keep it unpublished.

## Defining a concept

Concepts live in `content/concepts/<slug>.md` and may carry text, an image, an
audio file, or several at once:

```md
---
title: 'فقدان'
summary: 'نبودِ چیزی که هنوز جای خالی‌اش شکل دارد.'
date: '2026-12-11'
tags: ['ذهن']
image: '/concepts/faqdan.svg'        # optional, from public/
imageAlt: 'حلقه‌های هم‌مرکز'
audio: '/concepts/faqdan.mp3'        # optional, from public/
audioTitle: 'روایت صوتی فقدان'
---

متن تعریف…
```

The card badge shows the detected type automatically (متن / تصویر / صدا /
تصویر و صدا). Each concept page also lists the posts that mention it, matched as
a whole word so «مرز» does not match «مرزی».

## Development

```bash
npm ci
npm run dev      # http://localhost:3000
npm run typecheck
npm run build
```

## Docker

```bash
docker compose up -d --build
# http://localhost:3000
```

The image builds with `output: 'standalone'`; `content/` is copied into the
runtime so posts are available.

## Design notes

The visual language is documented in the "شیشه، نور، عمق" post. In short:

- frosted glass surfaces with hairline top highlights
- one light direction: shadows fall down-right, highlights sit up-left
- depth through layered `translateZ` and slow float
- colour only in the ambient field, never in body text
- honours `prefers-reduced-motion` and `prefers-color-scheme`

## License

See [LICENSE](./LICENSE).
