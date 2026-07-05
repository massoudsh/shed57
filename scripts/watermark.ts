/**
 * watermark.ts
 * اضافه کردن واترمارک متنی به تصاویر قبل از آپلود
 *
 * استفاده:
 *   npx tsx scripts/watermark.ts [input-dir] [output-dir] [text]
 *
 * مثال:
 *   npx tsx scripts/watermark.ts ./my-images ./output "سوله ۵۷"
 *   npx tsx scripts/watermark.ts ./public/images ./public/images-wm "© massoud.dev"
 */

import sharp from 'sharp'
import { existsSync, mkdirSync, readdirSync } from 'fs'
import { extname, join, basename } from 'path'

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])

const inputDir = process.argv[2] || './public/images'
const outputDir = process.argv[3] || './public/images-watermarked'
const watermarkText = process.argv[4] || '© massoud.dev | سوله ۵۷'

async function addWatermark(inputPath: string, outputPath: string): Promise<void> {
  const image = sharp(inputPath)
  const meta = await image.metadata()

  const width = meta.width ?? 800
  const height = meta.height ?? 600

  // Font size proportional to image size
  const fontSize = Math.max(16, Math.round(Math.min(width, height) * 0.04))
  const padding = Math.round(fontSize * 0.8)
  const textWidth = Math.round(watermarkText.length * fontSize * 0.55)
  const textHeight = Math.round(fontSize * 1.5)

  // SVG watermark — bottom-right corner
  const svgOverlay = `
<svg width="${textWidth + padding * 2}" height="${textHeight + padding * 2}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="100%" height="100%" fill="rgba(0,0,0,0.35)" rx="4"/>
  <text
    x="${padding}"
    y="${textHeight}"
    font-family="Arial, sans-serif"
    font-size="${fontSize}"
    fill="rgba(255,255,255,0.88)"
    font-weight="600"
  >${watermarkText}</text>
</svg>`

  const overlayBuffer = Buffer.from(svgOverlay)
  const overlayW = textWidth + padding * 2
  const overlayH = textHeight + padding * 2

  await image
    .composite([
      {
        input: overlayBuffer,
        gravity: 'southeast',
        left: Math.max(0, width - overlayW - 12),
        top: Math.max(0, height - overlayH - 12)
      }
    ])
    .toFile(outputPath)

  console.log(`✓ ${basename(inputPath)} → ${basename(outputPath)}`)
}

async function run() {
  if (!existsSync(inputDir)) {
    console.error(`❌ پوشه ورودی یافت نشد: ${inputDir}`)
    process.exit(1)
  }

  mkdirSync(outputDir, { recursive: true })

  const files = readdirSync(inputDir).filter((f) => SUPPORTED.has(extname(f).toLowerCase()))

  if (files.length === 0) {
    console.log('هیچ تصویری برای پردازش یافت نشد.')
    process.exit(0)
  }

  console.log(`\nواترمارک: "${watermarkText}"`)
  console.log(`ورودی:   ${inputDir}`)
  console.log(`خروجی:  ${outputDir}`)
  console.log(`تعداد:  ${files.length} تصویر\n`)

  let success = 0
  let failed = 0

  for (const file of files) {
    const inputPath = join(inputDir, file)
    const outputPath = join(outputDir, file)
    try {
      await addWatermark(inputPath, outputPath)
      success++
    } catch (err) {
      console.error(`✗ ${file}: ${(err as Error).message}`)
      failed++
    }
  }

  console.log(`\nانجام شد: ${success} موفق، ${failed} ناموفق`)
}

run()
