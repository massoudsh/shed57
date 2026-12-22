// The daily rhythm, laid out on a 17-hour grid (05:00 → 22:00), following the
// paper template the author used. This is a working draft, not a prescription:
// the page says so out loud.

import { faDigits } from '@/lib/persian'

export interface RhythmBlock {
  start: number
  end: number
  title: string
  detail?: string
  kind: 'practice' | 'work' | 'meal' | 'rest'
}

export const dayStart = 5
export const dayEnd = 22

export const rhythmBlocks: RhythmBlock[] = [
  {
    start: 6,
    end: 7,
    title: 'یوگا',
    detail: 'بدن قبل از ذهن بیدار شود؛ چهل دقیقه حرکت، بیست دقیقه سکوت.',
    kind: 'practice'
  },
  {
    start: 8,
    end: 9,
    title: 'پایان روزه — پنجرهٔ غذا باز می‌شود',
    detail: 'اولین وعده بعد از دوازده ساعت روزه. آرام، نه برای جبران.',
    kind: 'meal'
  },
  {
    start: 9,
    end: 13,
    title: 'کار عمیق',
    detail: 'سنگین‌ترین کار روز در قلهٔ انرژی. موسیقی بی‌کلام، بدون کلام.',
    kind: 'work'
  },
  {
    start: 13,
    end: 14,
    title: 'ناهار و فاصله',
    detail: 'یک ساعت دور از صفحه‌ها؛ ناهار، آرام.',
    kind: 'meal'
  },
  {
    start: 14,
    end: 17,
    title: 'کار سبک‌تر',
    detail: 'جلسه، پاسخ، کارهای تکه‌تکه.',
    kind: 'work'
  },
  {
    start: 17,
    end: 19,
    title: 'کتاب و پادکست',
    detail: 'یک ساعت خواندن، یک ساعت شنیدن. هر دو با دفتر کنار دست.',
    kind: 'practice'
  },
  {
    start: 19,
    end: 20,
    title: 'موسیقی و شام',
    detail: 'آخرین وعدهٔ پنجرهٔ غذا، با موسیقی — نه به‌عنوان پس‌زمینه، به‌عنوان گوش دادن.',
    kind: 'meal'
  },
  {
    start: 20,
    end: 22,
    title: 'روزه شروع می‌شود',
    detail: 'دوازده ساعت بدون غذا تا هشت صبح. شب برای مرور، نوشتن و خواب.',
    kind: 'rest'
  }
]

export interface Practice {
  key: 'fasting' | 'yoga' | 'reading' | 'music'
  title: string
  window: string
  line: string
  detail: string
}

export const practices: Practice[] = [
  {
    key: 'fasting',
    title: 'روزهٔ ۱۲:۱۲',
    window: '۲۰:۰۰ → ۰۸:۰۰',
    line: 'دوازده ساعت روزه، دوازده ساعت پنجرهٔ غذا.',
    detail:
      'قاعده ساده است: هرچه در پنجرهٔ غذا می‌خوری، همان است. روزه برای لاغری نیست؛ برای اینکه بدن یک ریتم روشن داشته باشد و شب معده کار نکند.'
  },
  {
    key: 'yoga',
    title: 'یوگا',
    window: '۰۶:۰۰ → ۰۷:۰۰',
    line: 'اول صبح، قبل از هر صفحه‌ای.',
    detail:
      'اگر بعد از گوشی انجام شود، تبدیل به یک کار دیگر در فهرست می‌شود. قبل از هر ورودی، بدن باید حرکت کرده باشد.'
  },
  {
    key: 'reading',
    title: 'کتاب‌ها و پادکست‌ها',
    window: '۱۷:۰۰ → ۱۹:۰۰',
    line: 'خواندن و شنیدن، هر کدام سهم خودشان را دارند.',
    detail:
      'خواندن برای عمق، شنیدن برای زمان‌های دست‌پُر. هر دو با دفتر کنار دست؛ چیزی که نوشته نشود، برنمی‌گردد.'
  },
  {
    key: 'music',
    title: 'موسیقی',
    window: 'در طول روز',
    line: 'یکبار در روز، فقط گوش دادن — بدون کار دیگر.',
    detail:
      'موسیقی پس‌زمینه، موسیقی نیست؛ نویز است. روزی یک آلبوم کامل، یا یک قطعه با تمام توجه، چیزی است که هیچ‌وقت با پلی‌لیست تصادفی به دست نمی‌آید.'
  }
]

export function formatHour(hour: number): string {
  const h = faDigits(hour).padStart(2, '۰')
  return `${h}:۰۰`
}
