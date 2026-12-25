// The daily rhythm, laid out on a 17-hour day (05:00 → 22:00), following the
// paper template the author used. Times are minutes from midnight so the
// schedule can hold half-hours and be edited without losing accuracy.
// This file is imported by both the server page and the client board, so it
// must stay free of Node-only imports.

import { faDigits } from '@/lib/persian'

export type RhythmKind = 'practice' | 'work' | 'meal' | 'rest'

export interface RhythmBlock {
  id: string
  /** Minutes from midnight, 0–1439. */
  start: number
  /** Minutes from midnight, 1–1440. */
  end: number
  title: string
  detail?: string
  kind: RhythmKind
}

export const rhythmKindLabels: Record<RhythmKind, string> = {
  practice: 'تمرین',
  work: 'کار',
  meal: 'غذا',
  rest: 'استراحت'
}

export const rhythmKinds: RhythmKind[] = ['practice', 'work', 'meal', 'rest']

export const dayStart = 5 * 60
export const dayEnd = 22 * 60

/** The 12:12 fast: food is allowed only between 08:00 and 20:00. */
export const fastingWindow = {
  foodStart: 8 * 60,
  foodEnd: 20 * 60
}

export const rhythmBlocks: RhythmBlock[] = [
  {
    id: 'wake',
    start: 5 * 60,
    end: 6 * 60,
    title: 'بیداری و سکوت',
    detail: 'آب، نور، بی‌صدا؛ پیش از هر ورودی، یک نفس و نگاهی به آسمان.',
    kind: 'practice'
  },
  {
    id: 'yoga',
    start: 6 * 60,
    end: 7 * 60,
    title: 'یوگا',
    detail: 'بدن قبل از ذهن بیدار شود؛ چهل دقیقه حرکت، بیست دقیقه سکوت.',
    kind: 'practice'
  },
  {
    id: 'breakfast',
    start: 8 * 60,
    end: 9 * 60,
    title: 'پایان روزه — پنجرهٔ غذا باز می‌شود',
    detail: 'اولین وعده بعد از دوازده ساعت روزه. آرام، نه برای جبران.',
    kind: 'meal'
  },
  {
    id: 'deep-work',
    start: 9 * 60,
    end: 13 * 60,
    title: 'کار عمیق',
    detail: 'سنگین‌ترین کار روز در قلهٔ انرژی. موسیقی بی‌کلام، بدون کلام.',
    kind: 'work'
  },
  {
    id: 'lunch',
    start: 13 * 60,
    end: 14 * 60,
    title: 'ناهار و فاصله',
    detail: 'یک ساعت دور از صفحه‌ها؛ ناهار، آرام.',
    kind: 'meal'
  },
  {
    id: 'light-work',
    start: 14 * 60,
    end: 17 * 60,
    title: 'کار سبک‌تر',
    detail: 'جلسه، پاسخ، کارهای تکه‌تکه.',
    kind: 'work'
  },
  {
    id: 'reading',
    start: 17 * 60,
    end: 19 * 60,
    title: 'کتاب و پادکست',
    detail: 'یک ساعت خواندن، یک ساعت شنیدن. هر دو با دفتر کنار دست.',
    kind: 'practice'
  },
  {
    id: 'dinner-music',
    start: 19 * 60,
    end: 20 * 60,
    title: 'موسیقی و شام',
    detail: 'آخرین وعدهٔ پنجرهٔ غذا، با موسیقی — نه به‌عنوان پس‌زمینه، به‌عنوان گوش دادن.',
    kind: 'meal'
  },
  {
    id: 'fast',
    start: 20 * 60,
    end: 22 * 60,
    title: 'روزه شروع می‌شود',
    detail: 'دوازده ساعت بدون غذا تا هشت صبح. شب برای مرور، نوشتن و خواب.',
    kind: 'rest'
  }
]

export interface PracticeWindow {
  /** Minutes from midnight, inclusive. */
  from: number
  /** Minutes from midnight, exclusive. */
  to: number
}

export interface Practice {
  key: 'fasting' | 'yoga' | 'reading' | 'music'
  title: string
  window: string
  line: string
  detail: string
  /** Active windows in minutes from midnight; omitted means "all day". */
  windows?: PracticeWindow[]
}

export const practices: Practice[] = [
  {
    key: 'fasting',
    title: 'روزهٔ ۱۲:۱۲',
    window: '۲۰:۰۰ → ۰۸:۰۰',
    line: 'دوازده ساعت روزه، دوازده ساعت پنجرهٔ غذا.',
    detail:
      'قاعده ساده است: هرچه در پنجرهٔ غذا می‌خوری، همان است. روزه برای لاغری نیست؛ برای اینکه بدن یک ریتم روشن داشته باشد و شب معده کار نکند.',
    windows: [
      { from: 20 * 60, to: 24 * 60 },
      { from: 0, to: 8 * 60 }
    ]
  },
  {
    key: 'yoga',
    title: 'یوگا',
    window: '۰۶:۰۰ → ۰۷:۰۰',
    line: 'اول صبح، قبل از هر صفحه‌ای.',
    detail:
      'اگر بعد از گوشی انجام شود، تبدیل به یک کار دیگر در فهرست می‌شود. قبل از هر ورودی، بدن باید حرکت کرده باشد.',
    windows: [{ from: 6 * 60, to: 7 * 60 }]
  },
  {
    key: 'reading',
    title: 'کتاب‌ها و پادکست‌ها',
    window: '۱۷:۰۰ → ۱۹:۰۰',
    line: 'خواندن و شنیدن، هر کدام سهم خودشان را دارند.',
    detail:
      'خواندن برای عمق، شنیدن برای زمان‌های دست‌پُر. هر دو با دفتر کنار دست؛ چیزی که نوشته نشود، برنمی‌گردد.',
    windows: [{ from: 17 * 60, to: 19 * 60 }]
  },
  {
    key: 'music',
    title: 'موسیقی',
    window: 'در طول روز',
    line: 'یک‌بار در روز، فقط گوش دادن — بدون کار دیگر.',
    detail:
      'موسیقی پس‌زمینه، موسیقی نیست؛ نویز است. روزی یک آلبوم کامل، یا یک قطعه با تمام توجه، چیزی است که هیچ‌وقت با پلی‌لیست تصادفی به دست نمی‌آید.'
  }
]

/** Formats minutes from midnight as Persian-digit HH:MM (24h). */
export function formatMinutes(minutes: number): string {
  const wrapped = ((Math.round(minutes) % 1440) + 1440) % 1440
  const hours = Math.floor(wrapped / 60)
  const mins = wrapped % 60
  return `${faDigits(String(hours).padStart(2, '0'))}:${faDigits(String(mins).padStart(2, '0'))}`
}

/** Formats a duration in minutes as a readable Persian phrase. */
export function formatDuration(minutes: number): string {
  const total = Math.max(0, Math.round(minutes))
  if (total < 1) return 'کمتر از یک دقیقه'
  const hours = Math.floor(total / 60)
  const mins = total % 60
  if (hours && mins) return `${faDigits(hours)} ساعت و ${faDigits(mins)} دقیقه`
  if (hours) return `${faDigits(hours)} ساعت`
  return `${faDigits(mins)} دقیقه`
}

/** Short duration label for chips: «۱س ۳۰د». */
export function formatDurationShort(minutes: number): string {
  const total = Math.max(0, Math.round(minutes))
  if (total < 1) return '<۱د'
  const hours = Math.floor(total / 60)
  const mins = total % 60
  if (hours && mins) return `${faDigits(hours)}س ${faDigits(mins)}د`
  if (hours) return `${faDigits(hours)}س`
  return `${faDigits(mins)}د`
}

/** Converts minutes from midnight into the ASCII "HH:MM" of <input type="time">. */
export function toTimeInput(minutes: number): string {
  const clamped = Math.min(1439, Math.max(0, Math.round(minutes)))
  const hours = String(Math.floor(clamped / 60)).padStart(2, '0')
  const mins = String(clamped % 60).padStart(2, '0')
  return `${hours}:${mins}`
}

/** Parses an "HH:MM" time input value into minutes from midnight, or null. */
export function fromTimeInput(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim())
  if (!match) return null
  const hours = Number(match[1])
  const mins = Number(match[2])
  if (hours > 23 || mins > 59) return null
  return hours * 60 + mins
}

/** Local calendar day key in YYYY-MM-DD form (browser-local, never UTC). */
export function dateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Smallest block the editor accepts, in minutes. */
export const minBlockMinutes = 15

/** Checks the edited schedule and returns human-readable Persian issues. */
export function validateRhythmBlocks(blocks: RhythmBlock[]): string[] {
  if (blocks.length === 0) return ['برنامه خالی است؛ دست‌کم یک بلوک لازم است.']

  const issues: string[] = []
  const sorted = [...blocks].sort((a, b) => a.start - b.start)

  for (const block of sorted) {
    const name = block.title.trim() || 'بی‌عنوان'
    if (!block.title.trim()) {
      issues.push('یکی از بلوک‌ها عنوان ندارد.')
    }
    if (block.start < dayStart || block.end > dayEnd) {
      issues.push(
        `«${name}» باید بین ${formatMinutes(dayStart)} و ${formatMinutes(dayEnd)} باشد.`
      )
    }
    if (block.end - block.start < minBlockMinutes) {
      issues.push(
        `«${name}» باید دست‌کم ${faDigits(minBlockMinutes)} دقیقه باشد.`
      )
    }
  }

  for (let index = 1; index < sorted.length; index += 1) {
    const previous = sorted[index - 1]
    const block = sorted[index]
    if (block.start < previous.end) {
      const left = previous.title.trim() || 'بلوک بی‌عنوان'
      const right = block.title.trim() || 'بلوک بی‌عنوان'
      issues.push(`«${left}» و «${right}» روی هم می‌افتند.`)
    }
  }

  return Array.from(new Set(issues))
}

export interface FastingStatus {
  foodOpen: boolean
  /** Minutes from midnight at which the current state ends. */
  until: number
  /** Minutes remaining in the current state. */
  remaining: number
}

/** Whether the food window is open right now, and when that changes. */
export function getFastingStatus(minuteOfDay: number): FastingStatus {
  const { foodStart, foodEnd } = fastingWindow
  const foodOpen = minuteOfDay >= foodStart && minuteOfDay < foodEnd
  const until = foodOpen
    ? foodEnd
    : minuteOfDay < foodStart
      ? foodStart
      : 24 * 60 + foodStart
  return { foodOpen, until, remaining: until - minuteOfDay }
}

/** The window a practice is inside right now, if it has explicit windows. */
export function activePracticeWindow(
  practice: Practice,
  minuteOfDay: number
): PracticeWindow | null {
  if (!practice.windows) return null
  return (
    practice.windows.find(
      (window) => minuteOfDay >= window.from && minuteOfDay < window.to
    ) ?? null
  )
}
