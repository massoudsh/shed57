# سوله ۵۷ – Development Plan

Phased development plan for the سوله ۵۷ (Shed 57) Astro site. Each phase has a GitHub milestone and issues; work is tracked in the [GitHub Issues](https://github.com/massoudsh/shed57/issues) and optionally a [Project board](https://github.com/massoudsh/shed57/projects).

---

## Phase 1: Content & UX polish

**Goal:** Improve content presentation, navigation, and core UX without new backend features.

**Milestone:** [Phase 1: Content & UX](https://github.com/massoudsh/shed57/milestone/1)

| Priority | Focus                                                    |
| -------- | -------------------------------------------------------- |
| High     | Blog: reading time, better meta, related posts           |
| High     | Search: improve Pagefind UX (results page, keyboard nav) |
| Medium   | RTL and Persian typography audit                         |
| Medium   | Accessibility (a11y) audit and fixes                     |
| Low      | Footer links and optional sitemap page                   |

**Issues:** See [GitHub issues labeled `phase-1`](https://github.com/massoudsh/shed57/issues?q=is%3Aissue+label%3Aphase-1).

---

## Phase 2: Engagement & growth

**Goal:** Newsletter, optional social login, and light engagement features.

**Milestone:** [Phase 2: Engagement](https://github.com/massoudsh/shed57/milestone/2)

| Priority | Focus                                                       |
| -------- | ----------------------------------------------------------- |
| High     | Email / newsletter signup and basic automation              |
| Medium   | Optional social login (e.g. GitHub) for comments or admin   |
| Medium   | Comment system improvements (nested replies, moderation UX) |
| Low      | RSS improvements and promo (e.g. “Subscribe” CTA)           |

**Issues:** See [GitHub issues labeled `phase-2`](https://github.com/massoudsh/shed57/issues?q=is%3Aissue+label%3Aphase-2).

---

## Phase 3: Content & media

**Goal:** Better management and presentation of drawings, voice, and fashion content.

**Milestone:** [Phase 3: Content & media](https://github.com/massoudsh/shed57/milestone/3)

| Priority | Focus                                                                    |
| -------- | ------------------------------------------------------------------------ |
| High     | Media library / file management for images and audio                     |
| High     | PWA: offline support, install prompt, manifest                           |
| Medium   | Drawings/Voice/Fashion: real content pipeline (e.g. content collections) |
| Low      | Optional i18n (EN/FA) beyond current bilingual spots                     |

**Issues:** See [GitHub issues labeled `phase-3`](https://github.com/massoudsh/shed57/issues?q=is%3Aissue+label%3Aphase-3).

---

## Phase 4: Platform & scale

**Goal:** API, real-time (if needed), and operational readiness.

**Milestone:** [Phase 4: Platform](https://github.com/massoudsh/shed57/milestone/4)

| Priority | Focus                                                   |
| -------- | ------------------------------------------------------- |
| Medium   | API documentation (OpenAPI/Swagger) if APIs are exposed |
| Medium   | Performance and Core Web Vitals monitoring              |
| Low      | Real-time features (e.g. WebSocket) only if required    |
| Low      | Scalability (caching, CDN) as traffic grows             |

**Issues:** See [GitHub issues labeled `phase-4`](https://github.com/massoudsh/shed57/issues?q=is%3Aissue+label%3Aphase-4).

---

## Workflow

1. **Pick a phase** – Start with Phase 1; open its milestone and `phase-1` issues.
2. **Pick an issue** – Comment “I’m working on this” or assign yourself.
3. **Branch** – Create a branch from `main`, e.g. `feature/phase-1-reading-time`.
4. **Implement** – Code, test locally, run `npm run lint` and `npm run build`.
5. **PR** – Open a PR targeting `main`, link the issue, and request review if needed.
6. **Merge** – After merge, close the issue and move to the next.

---

## Links

- **Repo:** https://github.com/massoudsh/shed57
- **Issues:** https://github.com/massoudsh/shed57/issues
- **Roadmap (legacy):** [ROADMAP_COMPLETION.md](../ROADMAP_COMPLETION.md)
- **CI:** [.github/workflows/ci.yml](../.github/workflows/ci.yml) (lint, check, build, deploy)
