/**
 * optimize-images.ts
 * تولید نسخه‌های فشرده WebP/AVIF برای تصاویر public/ (که pipeline بیلد Astro
 * پردازش‌شان نمی‌کند، برخلاف تصاویر src/assets که با <Image> بهینه می‌شوند).
 * فایل اصلی حذف نمی‌شود — به‌عنوان fallback در <picture> باقی می‌ماند.
 *
 * استفاده:
 *   npx tsx scripts/optimize-images.ts [input-dir]
 *
 * مثال:
 *   npx tsx scripts/optimize-images.ts ./public/images
 *
 * (این اسکریپت به sharp نیاز دارد که در dependencies پروژه موجود است.)
 */

import sharp from 'sharp'
import { existsSync, readdirSync, statSync } from 'fs'
import { extname, join, basename } from 'path'

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png'])

const inputDir = process.argv[2] || './public/images'

async function optimize(inputPath: string): Promise<void> {
  const base = inputPath.slice(0, -extname(inputPath).length)
  const webpPath = `${base}.webp`
  const avifPath = `${base}.avif`

  const image = sharp(inputPath)
  await image.clone().webp({ quality: 82 }).toFile(webpPath)
  await image.clone().avif({ quality: 55 }).toFile(avifPath)

  const orig = statSync(inputPath).size
  const webp = statSync(webpPath).size
  const avif = statSync(avifPath).size

  console.log(
    `✓ ${basename(inputPath)}: ${(orig / 1024).toFixed(0)}KB → ` +
      `webp ${(webp / 1024).toFixed(0)}KB (${Math.round((100 * webp) / orig)}%), ` +
      `avif ${(avif / 1024).toFixed(0)}KB (${Math.round((100 * avif) / orig)}%)`
  )
}

async function run() {
  if (!existsSync(inputDir)) {
    console.error(`❌ پوشه ورودی یافت نشد: ${inputDir}`)
    process.exit(1)
  }

  const files = readdirSync(inputDir).filter((f) => SUPPORTED.has(extname(f).toLowerCase()))

  if (files.length === 0) {
    console.log('هیچ تصویری برای پردازش یافت نشد.')
    process.exit(0)
  }

  console.log(`\nورودی: ${inputDir} — ${files.length} تصویر\n`)

  let success = 0
  let failed = 0

  for (const file of files) {
    try {
      await optimize(join(inputDir, file))
      success++
    } catch (err) {
      console.error(`✗ ${file}: ${(err as Error).message}`)
      failed++
    }
  }

  console.log(`\nانجام شد: ${success} موفق، ${failed} ناموفق`)
  console.log('یادآوری: برای استفاده از خروجی‌ها، source های <picture> را در کد آپدیت کنید.')
}

run()
