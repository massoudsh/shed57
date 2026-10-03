# دستورالعمل ویکی دانش پروژه

این پروژه یک ویکی دانش زنده در `.noqte/wiki/` دارد. هدف آن ثبت خلاصه‌ی فشرده‌ی معماری، entityها، conceptها و تصمیم‌های پروژه است تا برای هر تسک نیازی به بازخوانی کل کدبیس نباشد.

## شروع هر مکالمه

1. ابتدا `.noqte/wiki/overview.md` و `.noqte/wiki/index.md` را بخوان.
2. فقط صفحه‌های مرتبط در `entities/` و `concepts/` را در صورت نیاز بخوان.
3. کل کدبیس را بدون دلیل بازاسکن نکن.

## پس از تغییر کد

هر تغییر معنایی در کد باید در پایان همان مکالمه در ویکی منعکس شود:

1. entity یا concept تحت‌تأثیر را مشخص کن.
2. صفحه‌ی مرتبط را با فیلدهای تغییرکرده، امضای توابع، routeها، dependencyها یا edge caseهای جدید به‌روز کن.
3. فقط برای entity یا concept مستقل و مهم صفحه‌ی جدید بساز؛ در غیر این صورت صفحه‌ی موجود را به‌روزرسانی کن.
4. حداکثر یک خط به `.noqte/wiki/log.md` اضافه کن:
   `## [YYYY-MM-DD] update | <خلاصه تغییر>`

تغییرات trivial مانند typo، فرمت یا rename بدون تغییر امضا به‌روزرسانی ویکی لازم ندارند.

## ساختار ویکی

- `overview.md`: نمای کلی پروژه، حداکثر ۴۰۰ کلمه
- `index.md`: فهرست صفحه‌ها با خلاصه‌ی یک‌خطی
- `log.md`: تاریخچه‌ی تغییرات ویکی
- `entities/`: مدل‌ها، سرویس‌ها، routerها و صفحه‌های کلیدی
- `concepts/`: flowها، patternها، قراردادها و تصمیم‌های معماری
- `sources/`: خلاصه‌ی فایل‌های کدی که چندجا به آن‌ها ارجاع می‌شود
- `schema.md`: قوانین کامل ساختار و لینک‌گذاری

## قواعد لینک و نام‌گذاری

- لینک‌ها به سبک Obsidian باشند: `[[entities/user]]`، بدون `.md`.
- نام فایل‌ها lowercase و با hyphen باشند.
- صفحه‌ی جدید فقط وقتی ساخته شود که حداقل سه ارجاع آینده داشته باشد یا یک concept مستقل و قابل‌توجه باشد.
- هر تغییر در ویکی را یک‌جا و در پایان کار انجام بده، نه بعد از هر فایل.

## اعتبارسنجی

وقتی کاربر درخواست بازبینی ویکی کرد، orphanها، لینک‌های شکسته، تناقض‌ها و صفحه‌های کهنه را بررسی و اصلاح کن.

## محدودیت اجرای پروژه

بیلدهای سنگین، نصب وابستگی‌های حجیم و اجرای SDK طبق راهنمای محیط پروژه روی سرور SSH انجام می‌شوند، نه داخل کانتینر. مرورگر و browser automation برای تست یا اعتبارسنجی مجاز نیست؛ از type-check، lint، تست‌های واحد/یکپارچه و بررسی HTTP/API استفاده کن.

## Cursor Cloud specific instructions

- Node.js 22.12 or newer is required (Astro 6.4). Install with npm and `package-lock.json` (`npm ci`). Do not use `bun.lock` for dependency install.
- `.cursor/cloud-install.sh` installs local PostgreSQL, writes a gitignored `.env` when missing, runs `npm ci`, then `prisma db push` and `prisma db seed`. `.cursor/cloud-start.sh` starts PostgreSQL and `npm run dev`.
- The dev server listens on `http://127.0.0.1:4321` (`host` is set in `astro.config.ts`). The local role and database are both named `shed57` and are for this VM only.
- Admin email is `admin@shed57.local`. The password is the `ADMIN_PASSWORD` value created in `.env`.
- `npm run db:seed` does not run `prisma/seed.ts`: the `prisma.seed` field sits inside `scripts` instead of at the top level of `package.json`. Seed with `npx tsx prisma/seed.ts`.
- Verify with `npm run lint:ci`, `npm run check`, and `npx tsx scripts/smoke-test.ts http://127.0.0.1:4321`. A newsletter signup `POST /api/subscribe` checks Prisma. Do not use browser automation.
