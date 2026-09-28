# Shed57 Next.js preview (`web/`)

Greenfield **Next.js App Router** scaffold for migrating off Astro.  
The live Arvan site stays on root Astro until an explicit cutover.

## Run

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000 — RTL Persian homepage with brand **سوله ۵۷**.  
English stub: http://localhost:3000/en

## Layout

- `src/app/` — App Router (`/` fa, `/en` stub)
- `src/components/` — HomePage, header, trippy atmosphere
- `src/styles/` — trippy + home CSS (ported from Astro)
- `content/blog` → symlink to repo `src/content/blog` (preserve markdown)
- `public/` — fonts (Vazirmatn), logo, avatar, sample portraits, audio

## Notes

- Root Astro (`npm run dev` at repo root) is unchanged.
- Prisma / admin / full blog routes land in later phases — see project store migration plan.
- Do not deploy this folder to Arvan as the primary site until cutover is approved.
