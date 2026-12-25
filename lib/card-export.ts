import { site } from '@/lib/site'

export type CardExportFormat = 'jpeg' | 'pdf'

const CARD_WIDTH = 1440
const CARD_HEIGHT = 860
const PANEL = { x: 36, y: 36, width: 1368, height: 788, radius: 44 }
const PORTRAIT = { x: 962, y: 235, size: 390, radius: 40 }

interface ExportCopy {
  name: string
  nameEn: string
  role: string
  email: string
  siteLabel: string
  siteUrl: string
  social: ReadonlyArray<{ label: string; href: string }>
}

function exportCopy(): ExportCopy {
  const { card } = site
  return {
    name: card.name,
    nameEn: card.nameEn,
    role: card.role,
    email: card.email,
    siteLabel: card.site,
    siteUrl: site.url,
    social: site.social
  }
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

function fillRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: string | CanvasGradient
) {
  roundedRectPath(ctx, x, y, width, height, radius)
  ctx.fillStyle = fill
  ctx.fill()
}

function strokeRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  stroke: string | CanvasGradient,
  lineWidth = 1.5
) {
  roundedRectPath(ctx, x, y, width, height, radius)
  ctx.strokeStyle = stroke
  ctx.lineWidth = lineWidth
  ctx.stroke()
}

function radialGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  alpha: number
) {
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = gradient
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2)
  ctx.restore()
}

function drawBackground(ctx: CanvasRenderingContext2D) {
  const base = ctx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT)
  base.addColorStop(0, '#03050e')
  base.addColorStop(0.48, '#070b1d')
  base.addColorStop(1, '#0a0718')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  radialGlow(ctx, CARD_WIDTH * 0.82, CARD_HEIGHT * 0.1, 620, '#22d3ee', 0.34)
  radialGlow(ctx, CARD_WIDTH * 0.12, CARD_HEIGHT * 0.88, 640, '#8b5cf6', 0.36)
  radialGlow(ctx, CARD_WIDTH * 0.48, CARD_HEIGHT * 0.52, 520, '#ec4899', 0.14)

  // Faint holo-grid.
  ctx.save()
  ctx.strokeStyle = 'rgba(148, 197, 255, 0.055)'
  ctx.lineWidth = 1
  for (let x = 0; x <= CARD_WIDTH; x += 64) {
    ctx.beginPath()
    ctx.moveTo(x + 0.5, 0)
    ctx.lineTo(x + 0.5, CARD_HEIGHT)
    ctx.stroke()
  }
  for (let y = 0; y <= CARD_HEIGHT; y += 64) {
    ctx.beginPath()
    ctx.moveTo(0, y + 0.5)
    ctx.lineTo(CARD_WIDTH, y + 0.5)
    ctx.stroke()
  }
  ctx.restore()

  // Deterministic star field.
  let seed = 57
  const nextRandom = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let index = 0; index < 170; index += 1) {
    const x = nextRandom() * CARD_WIDTH
    const y = nextRandom() * CARD_HEIGHT
    const radius = 0.4 + nextRandom() * 1.6
    const alpha = 0.18 + nextRandom() * 0.55
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fillStyle =
      index % 5 === 0
        ? `rgba(165, 243, 252, ${alpha})`
        : index % 7 === 0
          ? `rgba(216, 180, 254, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`
    ctx.fill()
  }
}

function drawPanel(ctx: CanvasRenderingContext2D) {
  ctx.save()
  ctx.shadowColor = 'rgba(34, 211, 238, 0.28)'
  ctx.shadowBlur = 70
  const panelFill = ctx.createLinearGradient(
    PANEL.x,
    PANEL.y,
    PANEL.x + PANEL.width,
    PANEL.y + PANEL.height
  )
  panelFill.addColorStop(0, 'rgba(17, 28, 52, 0.82)')
  panelFill.addColorStop(0.5, 'rgba(11, 16, 38, 0.8)')
  panelFill.addColorStop(1, 'rgba(20, 12, 40, 0.86)')
  fillRoundedRect(
    ctx,
    PANEL.x,
    PANEL.y,
    PANEL.width,
    PANEL.height,
    PANEL.radius,
    panelFill
  )
  ctx.restore()

  // Inner aurora wash clipped to the glass sheet.
  ctx.save()
  roundedRectPath(ctx, PANEL.x, PANEL.y, PANEL.width, PANEL.height, PANEL.radius)
  ctx.clip()
  radialGlow(ctx, PANEL.x + PANEL.width * 0.78, PANEL.y + 120, 420, '#22d3ee', 0.14)
  radialGlow(ctx, PANEL.x + 150, PANEL.y + PANEL.height - 80, 460, '#a78bfa', 0.16)
  // Hairline scan texture.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.016)'
  for (let y = PANEL.y; y < PANEL.y + PANEL.height; y += 4) {
    ctx.fillRect(PANEL.x, y, PANEL.width, 1)
  }
  ctx.restore()

  const border = ctx.createLinearGradient(
    PANEL.x,
    PANEL.y,
    PANEL.x + PANEL.width,
    PANEL.y + PANEL.height
  )
  border.addColorStop(0, 'rgba(103, 232, 249, 0.72)')
  border.addColorStop(0.35, 'rgba(167, 139, 250, 0.34)')
  border.addColorStop(0.68, 'rgba(244, 114, 182, 0.46)')
  border.addColorStop(1, 'rgba(103, 232, 249, 0.58)')
  strokeRoundedRect(
    ctx,
    PANEL.x + 0.75,
    PANEL.y + 0.75,
    PANEL.width - 1.5,
    PANEL.height - 1.5,
    PANEL.radius,
    border,
    1.5
  )

  // Top edge specular highlight.
  const highlight = ctx.createLinearGradient(PANEL.x, PANEL.y, PANEL.x + 520, PANEL.y)
  highlight.addColorStop(0, 'rgba(255, 255, 255, 0)')
  highlight.addColorStop(0.5, 'rgba(255, 255, 255, 0.26)')
  highlight.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.save()
  ctx.strokeStyle = highlight
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(PANEL.x + PANEL.radius, PANEL.y + 1.5)
  ctx.lineTo(PANEL.x + 580, PANEL.y + 1.5)
  ctx.stroke()
  ctx.restore()

  drawCornerBrackets(ctx)
}

function drawCornerBrackets(ctx: CanvasRenderingContext2D) {
  const inset = 20
  const length = 44
  const left = PANEL.x + inset
  const right = PANEL.x + PANEL.width - inset
  const top = PANEL.y + inset
  const bottom = PANEL.y + PANEL.height - inset

  ctx.save()
  ctx.strokeStyle = 'rgba(103, 232, 249, 0.72)'
  ctx.lineWidth = 2.4
  ctx.lineCap = 'round'

  // Top-right
  ctx.beginPath()
  ctx.moveTo(right - length, top)
  ctx.lineTo(right, top)
  ctx.lineTo(right, top + length)
  ctx.stroke()
  // Top-left
  ctx.beginPath()
  ctx.moveTo(left + length, top)
  ctx.lineTo(left, top)
  ctx.lineTo(left, top + length)
  ctx.stroke()
  // Bottom-right
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.6)'
  ctx.beginPath()
  ctx.moveTo(right - length, bottom)
  ctx.lineTo(right, bottom)
  ctx.lineTo(right, bottom - length)
  ctx.stroke()
  // Bottom-left
  ctx.beginPath()
  ctx.moveTo(left + length, bottom)
  ctx.lineTo(left, bottom)
  ctx.lineTo(left, bottom - length)
  ctx.stroke()
  ctx.restore()
}

function drawPortraitRings(ctx: CanvasRenderingContext2D) {
  const cx = PORTRAIT.x + PORTRAIT.size / 2
  const cy = PORTRAIT.y + PORTRAIT.size / 2

  ctx.save()
  ctx.lineWidth = 1.4
  ctx.setLineDash([3, 9])
  ctx.strokeStyle = 'rgba(103, 232, 249, 0.25)'
  ctx.beginPath()
  ctx.arc(cx, cy, PORTRAIT.size / 2 + 34, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  ctx.lineWidth = 2.4
  ctx.lineCap = 'round'
  ctx.strokeStyle = 'rgba(103, 232, 249, 0.62)'
  ctx.shadowColor = 'rgba(34, 211, 238, 0.7)'
  ctx.shadowBlur = 14
  ctx.beginPath()
  ctx.arc(cx, cy, PORTRAIT.size / 2 + 34, -0.7, 0.35)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(244, 114, 182, 0.58)'
  ctx.shadowColor = 'rgba(244, 114, 182, 0.6)'
  ctx.beginPath()
  ctx.arc(cx, cy, PORTRAIT.size / 2 + 34, 2.15, 3.1)
  ctx.stroke()
  ctx.restore()
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number
) {
  const imageRatio = image.naturalWidth / image.naturalHeight
  const boxRatio = width / height
  let sx = 0
  let sy = 0
  let sw = image.naturalWidth
  let sh = image.naturalHeight
  if (imageRatio > boxRatio) {
    sw = image.naturalHeight * boxRatio
    sx = (image.naturalWidth - sw) / 2
  } else {
    sh = image.naturalWidth / boxRatio
    sy = (image.naturalHeight - sh) / 2
  }
  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height)
}

function drawPortrait(ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
  const { x, y, size, radius } = PORTRAIT

  ctx.save()
  ctx.shadowColor = 'rgba(34, 211, 238, 0.45)'
  ctx.shadowBlur = 46
  fillRoundedRect(ctx, x, y, size, size, radius, '#0a1024')
  ctx.restore()

  ctx.save()
  roundedRectPath(ctx, x, y, size, size, radius)
  ctx.clip()
  drawImageCover(ctx, image, x, y, size, size)

  // Iridescent glass sheen over the portrait.
  const sheen = ctx.createLinearGradient(x, y, x + size, y + size)
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.18)')
  sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0)')
  sheen.addColorStop(0.78, 'rgba(34, 211, 238, 0.08)')
  sheen.addColorStop(1, 'rgba(167, 139, 250, 0.18)')
  ctx.fillStyle = sheen
  ctx.fillRect(x, y, size, size)

  ctx.fillStyle = 'rgba(103, 232, 249, 0.045)'
  for (let lineY = y; lineY < y + size; lineY += 5) {
    ctx.fillRect(x, lineY, size, 1)
  }
  ctx.restore()

  const frame = ctx.createLinearGradient(x, y, x + size, y + size)
  frame.addColorStop(0, 'rgba(165, 243, 252, 0.95)')
  frame.addColorStop(0.48, 'rgba(167, 139, 250, 0.6)')
  frame.addColorStop(1, 'rgba(244, 114, 182, 0.85)')
  strokeRoundedRect(ctx, x + 0.75, y + 0.75, size - 1.5, size - 1.5, radius, frame, 2)

  // Small identity plate below the portrait.
  const plateY = y + size + 34
  ctx.save()
  fillRoundedRect(
    ctx,
    x,
    plateY,
    size,
    48,
    18,
    'rgba(9, 18, 36, 0.66)'
  )
  strokeRoundedRect(ctx, x + 0.75, plateY + 0.75, size - 1.5, 46.5, 18, 'rgba(103, 232, 249, 0.3)')
  ctx.beginPath()
  ctx.arc(x + size - 30, plateY + 24, 5, 0, Math.PI * 2)
  ctx.fillStyle = '#67e8f9'
  ctx.shadowColor = 'rgba(103, 232, 249, 0.9)'
  ctx.shadowBlur = 12
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.direction = 'ltr'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  ctx.font = '600 17px Estedad, sans-serif'
  ctx.fillStyle = 'rgba(228, 247, 255, 0.88)'
  ctx.fillText('SHED 57  /  ID 057', x + size - 48, plateY + 25)
  ctx.restore()
}

function drawPillLabel(ctx: CanvasRenderingContext2D, text: string, right: number, top: number) {
  ctx.save()
  ctx.font = '600 22px Estedad, sans-serif'
  ctx.direction = 'rtl'
  const textWidth = ctx.measureText(text).width
  const width = textWidth + 58
  const height = 46
  const x = right - width
  fillRoundedRect(
    ctx,
    x,
    top,
    width,
    height,
    height / 2,
    'rgba(34, 211, 238, 0.12)'
  )
  strokeRoundedRect(ctx, x + 0.75, top + 0.75, width - 1.5, height - 1.5, height / 2, 'rgba(103, 232, 249, 0.45)')
  ctx.beginPath()
  ctx.arc(x + 24, top + height / 2, 4.5, 0, Math.PI * 2)
  ctx.fillStyle = '#67e8f9'
  ctx.shadowColor = 'rgba(103, 232, 249, 0.9)'
  ctx.shadowBlur = 10
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = 'rgba(207, 250, 254, 0.95)'
  ctx.fillText(text, x + width - 18, top + height / 2 + 1)
  ctx.restore()
}

function drawInfoRow(
  ctx: CanvasRenderingContext2D,
  label: string,
  value: string,
  baseline: number
) {
  ctx.save()
  ctx.direction = 'rtl'
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'right'
  ctx.font = '500 20px Estedad, sans-serif'
  ctx.fillStyle = 'rgba(125, 211, 252, 0.82)'
  ctx.fillText(label, 900, baseline)
  const labelWidth = ctx.measureText(label).width
  const valueRight = 900 - labelWidth - 20

  ctx.direction = 'ltr'
  ctx.textAlign = 'right'
  ctx.font = '600 27px Estedad, sans-serif'
  ctx.fillStyle = '#f8fbff'
  ctx.fillText(value, valueRight, baseline + 1)
  ctx.restore()
}

function drawSocialPills(
  ctx: CanvasRenderingContext2D,
  social: ReadonlyArray<{ label: string }>,
  right: number,
  top: number
) {
  let cursor = right
  ctx.save()
  ctx.font = '500 21px Estedad, sans-serif'
  ctx.textBaseline = 'middle'
  ctx.direction = 'ltr'

  for (const item of social) {
    const textWidth = ctx.measureText(item.label).width
    const width = textWidth + 48
    const height = 46
    const x = cursor - width
    if (x < 110) break

    fillRoundedRect(
      ctx,
      x,
      top,
      width,
      height,
      height / 2,
      'rgba(255, 255, 255, 0.065)'
    )
    strokeRoundedRect(
      ctx,
      x + 0.75,
      top + 0.75,
      width - 1.5,
      height - 1.5,
      height / 2,
      'rgba(186, 230, 253, 0.32)'
    )
    ctx.textAlign = 'center'
    ctx.fillStyle = 'rgba(241, 250, 255, 0.94)'
    ctx.fillText(item.label, x + width / 2, top + height / 2 + 1)
    cursor = x - 12
  }
  ctx.restore()
}

function drawCopy(ctx: CanvasRenderingContext2D) {
  const copy = exportCopy()
  const right = 900

  // Tiny top-left technical tag.
  ctx.save()
  ctx.direction = 'ltr'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '600 15px Estedad, sans-serif'
  ctx.fillStyle = 'rgba(148, 197, 255, 0.68)'
  ctx.fillText('DIGITAL CALLING CARD  /  057', 110, 168)
  ctx.restore()

  drawPillLabel(ctx, 'کارت ویزیت', right, 140)

  // Name.
  ctx.save()
  ctx.direction = 'rtl'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '800 76px Estedad, sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(103, 232, 249, 0.38)'
  ctx.shadowBlur = 26
  ctx.fillText(copy.name, right, 270)
  ctx.restore()

  // Latin name.
  ctx.save()
  ctx.direction = 'ltr'
  ctx.textAlign = 'right'
  ctx.font = '500 24px Estedad, sans-serif'
  ctx.fillStyle = 'rgba(165, 243, 252, 0.86)'
  ctx.fillText(copy.nameEn.toUpperCase(), right, 322)
  ctx.restore()

  if (copy.role) {
    ctx.save()
    ctx.direction = 'rtl'
    ctx.textAlign = 'right'
    ctx.font = '600 23px Estedad, sans-serif'
    ctx.fillStyle = 'rgba(216, 180, 254, 0.92)'
    ctx.fillText(copy.role, right, 360)
    ctx.restore()
  }

  // Light divider.
  const dividerY = copy.role ? 386 : 372
  const divider = ctx.createLinearGradient(110, dividerY, right, dividerY)
  divider.addColorStop(0, 'rgba(103, 232, 249, 0)')
  divider.addColorStop(0.35, 'rgba(103, 232, 249, 0.36)')
  divider.addColorStop(0.78, 'rgba(167, 139, 250, 0.42)')
  divider.addColorStop(1, 'rgba(244, 114, 182, 0.2)')
  ctx.save()
  ctx.strokeStyle = divider
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(110, dividerY + 0.5)
  ctx.lineTo(right, dividerY + 0.5)
  ctx.stroke()
  ctx.restore()

  // Contact rows.
  let rowBaseline = dividerY + 58
  drawInfoRow(ctx, 'وب‌سایت', copy.siteLabel, rowBaseline)
  if (copy.email) {
    rowBaseline += 50
    drawInfoRow(ctx, 'ایمیل', copy.email, rowBaseline)
  }

  drawSocialPills(ctx, copy.social, right, rowBaseline + 36)

  // Spec line at the bottom of the copy column.
  ctx.save()
  ctx.direction = 'ltr'
  ctx.textAlign = 'left'
  ctx.font = '500 16px Estedad, sans-serif'
  ctx.fillStyle = 'rgba(160, 190, 230, 0.56)'
  ctx.fillText(`${copy.siteUrl.replace(/^https?:\/\//, '')}  ·  SHED 57`, 110, 762)
  ctx.restore()

  // Oversized watermark numeral.
  ctx.save()
  ctx.direction = 'rtl'
  ctx.textAlign = 'left'
  ctx.font = '800 300px Estedad, sans-serif'
  ctx.fillStyle = 'rgba(103, 232, 249, 0.055)'
  ctx.fillText('۵۷', 82, 706)
  ctx.restore()
}

function loadPortrait(): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('portrait-load-failed'))
    image.src = '/images/portrait.jpg'
  })
}

async function prepareFonts() {
  if (typeof document === 'undefined' || !('fonts' in document)) return
  const samples = [
    '800 76px Estedad',
    '600 27px Estedad',
    '500 21px Estedad'
  ]
  try {
    await Promise.all(samples.map((font) => document.fonts.load(font, 'مسعود شمیرانی Massoud 57')))
    await document.fonts.ready
  } catch {
    // The export still renders with the fallback stack.
  }
}

async function renderCardCanvas(): Promise<HTMLCanvasElement> {
  await prepareFonts()
  const image = await loadPortrait()
  const canvas = document.createElement('canvas')
  canvas.width = CARD_WIDTH
  canvas.height = CARD_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas-unavailable')

  ctx.textBaseline = 'alphabetic'
  drawBackground(ctx)
  drawPanel(ctx)
  drawPortraitRings(ctx)
  drawPortrait(ctx, image)
  drawCopy(ctx)
  return canvas
}

function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error('jpeg-encode-failed'))
      },
      'image/jpeg',
      quality
    )
  })
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}

function baseFilename(): string {
  const slug = site.card.nameEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `visit-card-${slug || 'shed57'}`
}

function bytesToBlob(parts: Uint8Array[], type: string): Blob {
  const total = parts.reduce((sum, part) => sum + part.length, 0)
  const merged = new Uint8Array(total)
  let offset = 0
  for (const part of parts) {
    merged.set(part, offset)
    offset += part.length
  }
  return new Blob([merged], { type })
}

/** Wrap a JPEG into a single-page PDF using a DCTDecode image XObject. */
function buildPdf(jpegBytes: Uint8Array, width: number, height: number): Blob {
  const encoder = new TextEncoder()
  const parts: Uint8Array[] = []
  const objectOffsets: number[] = []
  let cursor = 0

  const push = (chunk: string | Uint8Array) => {
    const bytes = typeof chunk === 'string' ? encoder.encode(chunk) : chunk
    parts.push(bytes)
    cursor += bytes.length
  }

  const startObject = (id: number) => {
    objectOffsets[id] = cursor
    push(`${id} 0 obj\n`)
  }

  push('%PDF-1.4\n')
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]))

  startObject(1)
  push('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')

  startObject(2)
  push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')

  startObject(3)
  push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] ` +
      '/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n'
  )

  startObject(4)
  push(
    `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} ` +
      '/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode ' +
      `/Length ${jpegBytes.length} >>\nstream\n`
  )
  push(jpegBytes)
  push('\nendstream\nendobj\n')

  const content = `q\n${width} 0 0 ${height} 0 0 cm\n/Im0 Do\nQ\n`
  startObject(5)
  push(`<< /Length ${encoder.encode(content).length} >>\nstream\n${content}endstream\nendobj\n`)

  const xrefOffset = cursor
  push('xref\n0 6\n')
  push('0000000000 65535 f \n')
  for (let id = 1; id <= 5; id += 1) {
    push(`${String(objectOffsets[id]).padStart(10, '0')} 00000 n \n`)
  }
  push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`)

  return bytesToBlob(parts, 'application/pdf')
}

export async function exportVisitCard(format: CardExportFormat): Promise<void> {
  const canvas = await renderCardCanvas()
  if (format === 'jpeg') {
    const jpeg = await canvasToJpeg(canvas, 0.94)
    triggerDownload(jpeg, `${baseFilename()}.jpg`)
    return
  }

  const jpeg = await canvasToJpeg(canvas, 0.95)
  const bytes = new Uint8Array(await jpeg.arrayBuffer())
  const pdf = buildPdf(bytes, CARD_WIDTH, CARD_HEIGHT)
  triggerDownload(pdf, `${baseFilename()}.pdf`)
}
