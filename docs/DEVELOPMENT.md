# سوله ۵۷ – Development Plan

Phased development plan for the سوله ۵۷ (Shed 57) **Next.js** site (`web/`). Work is tracked in [GitHub Issues](https://github.com/massoudsh/shed57/issues) and optionally a [Project board](https://github.com/massoudsh/shed57/projects).

---

## Local commands

```bash
npm ci && npm ci --prefix web
npx prisma db push && npx tsx prisma/seed.ts
npm run dev          # http://127.0.0.1:3000
npm run lint:ci
npm run check
npm run smoke -- http://127.0.0.1:3000
```

---

## Phase 1: Content & UX polish

**Goal:** Improve content presentation, navigation, and core UX without new backend features.

**Milestone:** [Phase 1: Content & UX](https://github.com/massoudsh/shed57/milestone/1)

| Priority | Focus                                                    |
| -------- | -------------------------------------------------------- |
| High     | Blog: reading time, better meta, related posts           |
| High     | Search UX (results page, keyboard nav)                   |
| Medium   | RTL and Persian typography audit                         |
| Medium   | Accessibility (a11y) audit and fixes                     |
| Low      | Footer links and optional sitemap page                   |

---

## Phase 2: Engagement & growth

**Milestone:** [Phase 2: Engagement](https://github.com/massoudsh/shed57/milestone/2)

| Priority | Focus                                                       |
| -------- | ----------------------------------------------------------- |
| High     | Email / newsletter signup and basic automation              |
| Medium   | Optional social login for comments or admin                 |
| Medium   | Comment system improvements                                 |
| Low      | RSS improvements and promo CTA                              |

---

## Phase 3: Content & media

**Milestone:** [Phase 3: Content & media](https://github.com/massoudsh/shed57/milestone/3)

| Priority | Focus                                                                    |
| -------- | ------------------------------------------------------------------------ |
| High     | Media library / file management for images and audio                     |
| High     | PWA: offline support, install prompt, manifest                           |
| Medium   | Drawings/Voice/Fashion: real content pipeline                            |
| Low      | Optional i18n (EN/FA) beyond current bilingual spots                     |

---

## Phase 4: Platform & scale

**Milestone:** [Phase 4: Platform](https://github.com/massoudsh/shed57/milestone/4)

| Priority | Focus                                                   |
| -------- | ------------------------------------------------------- |
| Medium   | API documentation (OpenAPI/Swagger) if APIs are exposed |
| Medium   | Performance and Core Web Vitals monitoring              |
| Low      | Real-time features only if required                     |
| Low      | Scalability (caching, CDN) as traffic grows             |

---

## Links

- **Repo:** https://github.com/massoudsh/shed57
- **Issues:** https://github.com/massoudsh/shed57/issues
- **Migration notes:** [web/MIGRATION.md](../web/MIGRATION.md)
- **CI:** [.github/workflows/ci.yml](../.github/workflows/ci.yml)
