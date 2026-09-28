# Shed57 — سوله ۵۷

وبلاگ شخصی [Massoud Shemirani](https://massoud.dev) — کارگاه ذهنی برای ثبت مواجهه‌ها، روایت‌های درونی و جست‌وجوی آگاهی.

> **Live site:** [massoud.dev](https://massoud.dev) · Arvan preview: http://85.198.50.188/

> **Next.js migration preview:** greenfield App Router app in [`web/`](./web/) (Astro at repo root stays live until explicit cutover). Run `cd web && npm install && npm run dev`.

---

## Stack

| لایه | ابزار |
|---|---|
| Framework | [Astro 7](https://astro.build) + [astro-pure](https://astro-pure.js.org) 1.4.x · **Next.js preview in `web/`** |
| Adapter | `@astrojs/node` (SSR, standalone) |
| Styling | UnoCSS + custom CSS |
| Fonts | Satoshi (en) / Vazir woff2 (fa) |
| Database | Prisma 6.x + Supabase (PostgreSQL) |
| Auth | JWT + bcryptjs (admin-only) |
| Deploy | Self-hosted / ArvanCloud Cloud Server (Node) + Raspberry Pi 400 (static assets, optional) |
| Language | TypeScript + Astro |

---

## Features

- وبلاگ سریع، مینیمال و ریسپانسیو
- پشتیبانی کامل از RTL و فارسی (`dir="rtl"`)
- پشتیبانی از زبان انگلیسی با مسیر `/en/`
- جستجوی full-text در کل سایت
- RSS feed و sitemap خودکار
- صفحات SEO-friendly و Open Graph image پویا
- Table of Contents و lightbox برای تصاویر
- رندر فرمول‌های ریاضی با KaTeX
- سیستم کامنت با Waline
- پنل ادمین محافظت‌شده با JWT
- سرویس‌دهی دارایی از Raspberry Pi لوکال (اختیاری)
- Smoke test و watermark script

---

## ساختار صفحات

```
/             — صفحه اصلی (hero + sections)
/blog         — لیست پست‌ها
/about        — درباره من
/projects     — پروژه‌ها
/voice        — صدا
/drawings     — نقاشی‌ها
/fashion      — مد و فشن
/framework    — چارچوب ۱۸ ساعته
/partners-handbook — مرام‌نامه شرکا
/sponsorship  — حمایت مالی
/links        — لینک‌ها
/admin        — پنل مدیریت (JWT-protected)
/api/quote.json — endpoint نقل‌قول تصادفی
```

---

## پیش‌نیازها

- **Node.js** 18.0.0 یا بالاتر
- **PostgreSQL** (یا Supabase)
- **Git**

---

## شروع سریع

```bash
# ۱. نصب وابستگی‌ها
npm install

# ۲. تنظیم متغیرهای محیطی
npm run setup:env
# یا دستی: cp env.example .env

# ۳. راه‌اندازی دیتابیس (اختیاری)
npm run db:generate
npm run db:push
npm run db:seed

# ۴. اجرای سرور توسعه
npm run dev
# سایت روی http://127.0.0.1:4321/ بالا می‌آید
```

---

## متغیرهای محیطی

فایل `env.example` را به `.env` کپی کنید و مقادیر را تنظیم کنید:

```bash
# دیتابیس (ضروری)
DATABASE_URL="postgresql://username:password@localhost:5432/your_database"

# احراز هویت (ضروری)
JWT_SECRET="your-secure-jwt-secret"
SESSION_SECRET="your-secure-session-secret"

# ادمین (ضروری)
ADMIN_EMAIL="admin@yourdomain.com"
ADMIN_PASSWORD="your-secure-admin-password"

# آدرس سایت (اختیاری)
SITE_URL="https://yourdomain.com"

# سرویس دارایی از Raspberry Pi (اختیاری)
# PUBLIC_ASSET_BASE="http://192.168.1.x:8080"
# برای سرو از همان سرور اصلی خالی بگذار
PUBLIC_ASSET_BASE=""
```

لیست کامل متغیرها در [`env.example`](./env.example) موجود است.

---

## مدیریت محتوا

### نوشتن پست جدید

```bash
npm run new
```

این دستور یک scaffold تعاملی برای ساختن پست جدید اجرا می‌کند.

### ساختار frontmatter

```yaml
---
title: "عنوان پست"
description: "توضیح کوتاه"
pubDate: "2024-01-01"
heroImage: "/path/to/image.jpg"
tags: ["تگ۱", "تگ۲"]
---

محتوای پست...
```

پست‌ها در `src/content/blog/` به فرمت Markdown یا MDX ذخیره می‌شوند.

---

## پنل ادمین

پنل مدیریت در مسیر `/admin` قرار دارد و با JWT محافظت می‌شود.
برای دسترسی، `ADMIN_EMAIL` و `ADMIN_PASSWORD` را در `.env` تنظیم کنید.

---

## معماری دارایی‌ها

| حالت | توضیح |
|---|---|
| **حالت پیش‌فرض** | دارایی‌ها از همان سرور اصلی سرو می‌شوند (`PUBLIC_ASSET_BASE=""`) |
| **Pi mode** | فونت‌ها و تصاویر از Raspberry Pi لوکال سرو می‌شوند (`PUBLIC_ASSET_BASE="http://<Pi-IP>:8080"`) |

برای راه‌اندازی سرور Pi:

```bash
npm run pi:assets
```

---

## دستورات مفید

```bash
# توسعه
npm run dev            # اجرای سرور توسعه
npm run dev:check      # اجرا با type checking

# ساخت و پیش‌نمایش
npm run build          # build برای production
npm run preview        # پیش‌نمایش build

# محتوا
npm run new            # ساختن پست جدید

# دیتابیس
npm run db:generate    # generate کردن Prisma client
npm run db:push        # push کردن schema به دیتابیس
npm run db:migrate     # ساختن و اجرای migration
npm run db:studio      # باز کردن Prisma Studio
npm run db:seed        # seed کردن دیتابیس

# کیفیت کد
npm run lint           # رفع مشکلات linting
npm run format         # فرمت‌بندی کد
npm run check          # type checking

# ابزارهای دیگر
npm run clean          # پاک کردن فایل‌های build
npm run watermark      # اجرای watermark script
npm run smoke          # اجرای smoke test
```

---

## استقرار

### خودمیزبان (Self-hosted, Node) / ArvanCloud

پروژه با آداپتور `@astrojs/node` (حالت standalone) build می‌شود. مسیر پیشنهادی روی آروان: **Cloud Server** + nginx (نمونه‌ها در `deploy/arvan/`).

```bash
npm ci
npm run build
npm run start   # اجرای سرور تولیدشده روی dist/server/entry.mjs
```

متغیرهای محیطی را در فایل `.env` روی سرور تنظیم کنید و فرآیند را با یک process manager (مثل `pm2` یا `systemd`) نگه دارید. برای Docker/PaaS از `Dockerfile` ریشه استفاده کنید (`HOST=0.0.0.0`).

برای راهنمای کامل استقرار، فایل [`DEPLOYMENT.md`](./DEPLOYMENT.md) را ببینید.

---

## ساختار پروژه

```
/
├── src/
│   ├── content/blog/   — پست‌های وبلاگ (Markdown/MDX)
│   ├── pages/          — صفحات Astro
│   ├── components/     — کامپوننت‌های قابل‌استفاده مجدد
│   └── assets/         — فونت‌ها، CSS عمومی
├── prisma/             — schema و seed دیتابیس
├── scripts/            — ابزارهای utility (watermark، smoke-test، Pi server)
├── public/             — دارایی‌های استاتیک
├── env.example         — نمونه متغیرهای محیطی
└── astro.config.ts     — تنظیمات Astro
```

---

## License

Apache 2.0. فایل [`LICENSE`](./LICENSE) را ببینید.
