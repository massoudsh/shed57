# Shed57 — سوله ۵۷

وبلاگ شخصی [Massoud Shemirani](https://massoud.dev) — کارگاه ذهنی برای ثبت مواجهه‌ها، روایت‌های درونی و جست‌وجوی آگاهی.

> **Live site:** [massoud.dev](https://massoud.dev) · Arvan preview: http://85.198.50.188/

> Stack: **Next.js 15 App Router** in `web/` (Astro runtime removed).

---

## Stack

| لایه | ابزار |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) App Router (`web/`) |
| Runtime | Node standalone (`output: 'standalone'`) |
| Styling | Tailwind CSS 4 + custom CSS (`src/assets/styles`) |
| Motion | Framer Motion (landing hero) |
| Fonts | Satoshi (en) / Vazir woff2 (fa) |
| Database | Prisma 6.x + PostgreSQL |
| Auth | JWT + bcryptjs (admin-only) |
| Validation | Zod |
| Deploy | Self-hosted / ArvanCloud Cloud Server (Node) |
| Language | TypeScript + React |

---

## Features

- وبلاگ سریع، مینیمال و ریسپانسیو
- پشتیبانی کامل از RTL و فارسی (`dir="rtl"`)
- صفحه انگلیسی `/en` (homepage)
- جستجوی نوشته‌ها (`/search` + `/api/search`)
- جستجوی زنده با تأخیر تایپ (debounce) و شمارش نتایج
- زمان مطالعهٔ تقریبی روی کارت‌ها و صفحهٔ نوشته
- نوار پیشرفت مطالعه و فهرست مطالب خودکار با لینک‌های لنگر
- هم‌رسانی نوشته (کپی نشانی، تلگرام، X) و دعوت به اشتراک خبرنامه در هر نوشته
- نوشته‌های مرتبط بر اساس اشتراک برچسب‌ها (نه فقط تازگی)
- پالت فرمان سریع (`⌘K` / `Ctrl+K`) برای رفتن به صفحه‌ها و جست‌وجوی زندهٔ نوشته‌ها
- تنظیمات خواندن: اندازهٔ متن، فاصلهٔ خطوط و حالت حرکت آرام (ذخیره‌شده در مرورگر)
- ناوبری موبایل تک‌ردیفی به‌جای هدر چندخطی
- تم بنفش تریپی: هاله، دکمه‌ها، زیرخط ناوبری و حلقهٔ فوکوس همگی بنفش/بنفشه‌ای
- RSS feed و sitemap
- چندنویسنده (`/writers`)
- پنل ادمین محافظت‌شده با session/JWT
- Smoke test و watermark script

---

## ساختار صفحات

```
/             — صفحه اصلی (hero + sections)
/blog         — لیست پست‌ها
/writers      — نویسنده‌ها
/about        — درباره من
/projects     — پروژه‌ها
/voice        — صدا
/drawings     — نقاشی‌ها
/fashion      — مد و فشن
/framework    — چارچوب ۱۸ ساعته
/partners-handbook — مرام‌نامه شرکا
/sponsorship  — حمایت مالی
/links        — لینک‌ها
/admin        — پنل مدیریت
/api/quote.json — endpoint نقل‌قول
```

---

## پیش‌نیازها

- **Node.js** 22.12 یا بالاتر
- **PostgreSQL**
- **Git**

---

## شروع سریع

```bash
# ۱. نصب وابستگی‌ها (root + web)
npm ci
npm ci --prefix web

# ۲. تنظیم متغیرهای محیطی
npm run setup:env
# یا دستی: cp env.example .env

# ۳. دیتابیس
npx prisma db push
npx tsx prisma/seed.ts

# ۴. توسعه
npm run dev
# → http://localhost:3000
```

## اجرا با Docker

کل استک (وب + دیتابیس) با یک فرمان بالا می‌آید. سرویس `migrate` یک‌بار اسکیما را
می‌سازد و ادمین را seed می‌کند و سپس خارج می‌شود.

```bash
# ۱. متغیرهای محیطی
cp .env.docker.example .env
# JWT_SECRET را عوض کنید: openssl rand -base64 32

# ۲. ساخت و اجرا
docker compose up -d --build

# ۳. وضعیت و لاگ‌ها
docker compose ps
docker compose logs -f web
```

- وب: <http://localhost:3000>
- پورت دیتابیس روی میزبان `5433` است تا با Postgres محلی روی `5432` تداخل نکند.
- اگر `docker-compose` نسخهٔ قدیمی دارید، همان فرمان با خط تیره هم کار می‌کند.

### Scripts

| Script | توضیح |
|--------|--------|
| `npm run dev` | Next.js dev server (`web/`, port 3000) |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run lint` / `lint:ci` | ESLint in `web/` |
| `npm run check` | TypeScript check |
| `npm run smoke` | HTTP smoke tests |

Content lives in `src/content/{blog,authors}/`; legal pages in `content/terms/`. Shared CSS is in `src/assets/styles/` (symlinked into `web/styles/legacy`).

See [`web/MIGRATION.md`](web/MIGRATION.md) for cutover notes.
