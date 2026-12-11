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
| Type | Readex Pro, self-hosted in `public/fonts` |
| Deploy | Node standalone / Docker |

## Sections

- `/` — hero and the three latest posts
- `/blog` — all posts
- `/blog/[slug]` — a single post
- `/charter` — مرام‌نامه: the partners charter, 17 principles in six areas
- `/rhythm` — the 18-hour day: fasting 12:12, yoga, reading, music
- `/concepts` — a living glossary: words used across the writing, redefined together
- `/concepts/[slug]` — one concept, optionally with an image or an audio piece
- `/experiences` — lived experiences, in any medium: text, image, audio, or video
- `/experiences/[slug]` — one experience
- `/playbook` — frameworks, runbooks, and habits that took years to learn
- `/playbook/[slug]` — one playbook, with numbered steps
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

## Recording an experience

Experiences live in `content/experiences/<slug>.md` and accept any mix of media:

```md
---
title: 'کار کردن با دست'
summary: 'یک خط توضیح.'
date: '2026-12-09'
tags: ['ذهن']
kind: 'تأمل'                          # optional free-form label
image: '/experiences/dast.jpg'        # optional, from public/
audio: '/experiences/dast.mp3'        # optional
video: '/experiences/dast.mp4'        # optional
link: 'https://example.com'           # optional outbound link
linkLabel: 'دیدن پیوند'
---

متن…
```

## Writing a playbook

Playbooks live in `content/playbook/<slug>.md`. `category` is `framework`,
`runbook`, or `process`; `status` is `evolving`, `stable`, or `parked`.

```md
---
title: 'ساختن یک مزرعه'
summary: 'ترتیبی که جلوی بیشترین اشتباه را می‌گیرد.'
date: '2026-12-06'
category: runbook
status: evolving
duration: '۱۸ ساعت'          # optional
steps:
  - title: 'آب را روشن کن'
    detail: 'منبع، مقدار و رفتارش در فصل کم‌آبی.'
  - title: 'زمین را بخوان'
---

متن توضیحی…
```

Steps are optional. A playbook with steps shows them as a numbered list; one
without steps falls back to its status label. Playbooks and experiences also
cross-link any concept mentioned in their text.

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
