# Shed 57 — سوله ۵۷

A personal weblog rebuilt from scratch: Next.js App Router, liquid-glass surfaces,
and a deliberately small set of sections.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, `output: 'standalone'`) |
| Language | TypeScript |
| Content | Markdown files in `content/` (posts, experiences, concepts, playbook, architecture) |
| Styling | Hand-written CSS (no framework) |
| Type | Estedad (variable), self-hosted in `public/fonts` |
| Deploy | Node standalone / Docker |

## Sections

- `/` — mystic landing: a big «سوله ۵۷» hero with an interactive orrery of planets
  (`components/OrbitalField.tsx`), a soft pointer aurora (`components/HomeGlow.tsx`), live
  counts, three curated starting points, five recent works, and a grouped map of every section
- `/rama` — سرزمین راما: a seven-chapter illustrated future drawn from *Rendezvous with Rama* — rotating cylinder, bioluminescent mycelium, Neuralink, artificial biology, robot neighbours, and homes on the Moon and Mars
- `/blog` — all posts
- `/blog/[slug]` — a single post
- `/experiences` — lived experiences, in any medium: text, image, audio, or video
- `/experiences/[slug]` — one experience
- `/concepts` — a living glossary: words used across the writing, redefined together, with a stories rail of short narratives
- `/concepts/[slug]` — one concept, with its illustration, stepped story, optional gallery and audio piece. Two concepts add an interactive panel under the text: `otagh-mokab` (40 Hz chamber, `#chamber`, `components/ChamberField.tsx`) and `backpack` (the IT person's backpack, `#backpack`, `components/BackpackField.tsx`): a six-category 47-item checklist with progress saved in `localStorage` (`noqte:backpack:checked`), an "essentials only" filter, persona tabs (Vitalik Buterin's 40 L guide and Jack Dorsey's documented habits, with sources and caveats), three size cards and source links; data in `lib/backpack.ts`
- `/playbook/charter` — مرام‌نامه: the partners charter, 17 principles in six areas, then an annual vote section (`#vote`, `annualVote` rules in `lib/charter.ts`, `components/CharterVote.tsx`): each partner gets one vote per Persian year, tracked per-browser in `localStorage`, for breaking a deadlock or calling an extraordinary review; followed by an equilibrium lab (`#games`): nine Ramaland game-theory scenarios (repeated prisoner's dilemma, stag hunt, chicken, costly signalling, public goods, war of attrition, Nash bargaining, volunteer's dilemma, ultimatum) with live sliders, payoff matrices and computed Nash equilibria (`lib/charter-games.ts`, `components/CharterGames.tsx`). A casino-style lobby presents the nine illustrated cards; choosing one drops its table into view, tracks engagement through the play, and ends on a summary card with replay, next-table, and back-to-lobby actions; part of the life-notebook section, `/charter` redirects here
- `/rhythm` — the daily rhythm (05:00–22:00): fasting 12:12, yoga, reading, music — live current block and food window, daily check-ins, 14-day history, notes, and an editable schedule stored in localStorage, plus fixed evening rules: from 17:00 daytime fun ends and all digital tools go silent; at night the phone and everything else stay away and only a carried book remains nearby
- `/fekrgah` — فکرگاه: a collaborative thought-loop inside a canvas "brain". A thought is analysed by a deterministic second mind (`lib/fekrgah.ts`) that mirrors it, names the hidden assumption or feeling, and hands back a different angle each round; thoughts are drawn as neurons (`components/FekrgahBrain.tsx`) that light up, dim, connect by shared keywords and travel as pulses. Each thread ends in a letter explaining the thought back to its author, and can be shared as a `#f=` link after confirming that the link contains readable text. Old `?f=` links still open. Unshared threads are stored in localStorage
- `/playbook` — life notebooks (دفترچه‌های زندگی): frameworks, runbooks, and habits that took years to learn
- `/playbook/[slug]` — one life notebook, with an illustrated cover and numbered steps
- `/architecture` — architecture and interiors I love: Brutalism, Japandi, and more
- `/architecture/[slug]` — one architecture essay, with a credited image gallery
- `/search` — live search across posts, experiences, concepts, life notebooks and architecture, filterable by type
- `/about` — short introduction
- `/feed.xml` — RSS feed for posts, experiences, concepts, life notebooks and architecture

Sections are meant to be added one at a time. To add one, create a folder under
`app/`, a link in `lib/site.ts`, and an entry in `lib/sections.ts` (used by the
home world map and the footer).

## Endpoints

| Route | What it returns |
| --- | --- |
| `GET /api/search?q=<query>&kind=<all\|post\|experience\|concept\|playbook\|architecture\|observer\|page\|tool>&limit=<n>` | `{ query, kind, total, counts, results }` — `counts` holds per-kind matches for the query; `total` matches the active `kind` |
| `GET /api/health` | service status, content counts (posts, experiences, concepts, life notebooks, architectures, principles, practices) and the latest content date |
| `GET /feed.xml` | RSS 2.0 feed across all sections |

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

The post appears in the list, sitemap, and `/feed.xml` automatically.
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
storyKicker: 'روایتِ جای خالی'        # optional, small label above the story
storyTitle: 'حلقه‌ای که از یک لیوان جا می‌ماند'
story:                               # optional beats; rendered as a stepped story
  - title: 'جای خالی شکل می‌گیرد'
    text: 'وقتی چیزی می‌رود، جای آن خالی نمی‌ماند…'
  - title: 'فقدانی که با خبر می‌آید'
    text: 'یک روز، یک تماس، یک جملهٔ کوتاه…'
---

متن تعریف…
```

The card badge shows the detected type automatically (متن / تصویر / صدا /
تصویر و صدا); a concept with a gallery counts as «تصویر» even without a hero
image. When `story` beats exist, the concept page renders a stepped narrative
(`components/ConceptStory.tsx`, anchored at `#story`) and `/concepts` shows a
horizontal row of story bubbles (`components/ConceptStoriesRail.tsx`) linking to
it. Each concept page also lists the posts that mention it, matched as a
whole word so «مرز» does not match «مرزی».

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

## Writing a life notebook

Life notebooks live in `content/playbook/<slug>.md`. `category` is `framework`,
`runbook`, or `process`; `status` is `evolving`, `stable`, or `parked`.

```md
---
title: 'ساختن یک مزرعه'
summary: 'ترتیبی که جلوی بیشترین اشتباه را می‌گیرد.'
date: '2026-12-06'
category: runbook
status: evolving
duration: '۱۸ ساعت'          # optional
stepLabel: 'ایستگاه'          # optional, singular noun for steps (default: قدم)
image: '/playbook/covers/example.svg'   # optional illustrated cover
imageAlt: 'توضیح کوتاه تصویر'            # recommended with image
steps:
  - title: 'آب را روشن کن'
    detail: 'منبع، مقدار و رفتارش در فصل کم‌آبی.'
  - title: 'زمین را بخوان'
---

متن توضیحی…
```

Steps are optional. A notebook with steps shows them as a numbered list; one
without steps falls back to its status label. `stepLabel` controls the noun used
in card meta, detail meta and the steps heading (e.g. «ایستگاه» → «ایستگاه‌ها»).
Notebooks and experiences also cross-link any concept mentioned in their text.

## Writing an architecture entry

Architectures live in `content/architecture/<slug>.md`. `category` is `style`
or `interior`. Images go under `public/architecture/`.

```md
---
title: 'بروتالیسم؛ زیباییِ صادقانهٔ بتنِ عریان'
summary: 'یک خط توضیح برای کارت‌ها.'
date: '2026-12-22'
category: style
duration: 'حدود ۱۲ دقیقه'           # optional
image: '/architecture/brutalism/geisel.jpg'
imageAlt: 'کتابخانهٔ گایزل'
imageCredit: 'عکس از belisario · CC BY-SA 2.0'   # optional
imageCreditUrl: 'https://commons.wikimedia.org/…'
galleryTitle: 'بناها در یک نگاه'     # optional
gallery:
  - src: '/architecture/brutalism/trellick.jpg'
    title: 'برج ترلیک'
    meta: 'ارنو گلد‌فینگر · لندن، ۱۹۷۲'
    caption: '…'
    credit: 'عکس از Ethan Nunn · CC BY-SA 4.0'
    creditUrl: 'https://commons.wikimedia.org/…'
---

متن توضیحی…

<!-- gallery -->

ادامهٔ متن بعد از گالری…
```

The `<!-- gallery -->` marker decides where the gallery sits in the article;
without it the gallery is shown after the text. Always keep the credit and
license for every photo.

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

The image builds with `output: 'standalone'`; `content/` and `public/` are copied
into the runtime so posts, fonts and media are available.

Dependencies are cached in a BuildKit cache mount (`/root/.npm`), so only the
first build downloads packages. If the npm registry is slow or blocked on your
network, point the build at a mirror (the public registry stays the default):

```bash
NPM_REGISTRY=https://registry.npmmirror.com docker compose up -d --build
```

or, equivalently, `docker compose build --build-arg NPM_REGISTRY=...`.

## Design notes

The visual language is documented in the "شیشه، نور، عمق" post. In short:

- frosted glass surfaces with hairline top highlights
- one light direction: shadows fall down-right, highlights sit up-left
- depth through layered `translateZ` and slow float
- colour only in the ambient field, never in body text
- the base skin is "Ramaland" (deep violet night, acid lime, electric cyan, hot
  magenta and amber); the last layer of `app/globals.css` is the «قاب کارتونی»
  theme pulled from the cartoon backpack illustration — grass green, navy mat,
  charcoal, lavender and cream with orange/red sparks — recolouring every glass
  frame, chip, button, hero wash and the ambient sky. SVG scene art lives in
  `components/RamaArt.tsx`; drifting spores and the ringworld arc in
  `components/RamaAmbient.tsx`; `components/RamaArt` powers the `/rama`
  chapters, while the home hero orbits planets in `components/OrbitalField.tsx`
- produced frames live in `public/rama/` (`lunar-life.jpg`, `mycelium-neural.jpg`, `moss-giant.jpg`)
  and appear as full-width chapter plates on `/rama` and the `/rama` Open Graph images
- four accent tones — `violet`, `orchid`, `mint`, `peach` — exposed as `--tone`
  and chosen with `data-tone` on badges, world-map tiles and search results
- shared building blocks: `PostCard`, `CollectionCard`/`CollectionExplorer`
  (experiences, concepts, life notebooks, architecture), `ArticleHead` for every article-style page,
  and the glass `Nav` with its mobile sheet
- dark-first palette (`#10151a`) with a matching light theme (`#f6f1e3`)
- honours `prefers-reduced-motion` and `prefers-color-scheme`

## License

See [LICENSE](./LICENSE).
