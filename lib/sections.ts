// Client-safe registry for the main sections of the site. Used by the home
// bento, the footer, and anywhere a section needs a label + one-line pitch.

import type { Tone } from '@/lib/search-types'

export interface SiteSection {
  key:
    | 'rama'
    | 'blog'
    | 'experiences'
    | 'concepts'
    | 'playbook'
    | 'architecture'
    | 'charter'
    | 'rhythm'
  href: string
  label: string
  kicker: string
  description: string
  tone: Tone
}

export const sections: SiteSection[] = [
  {
    key: 'rama',
    href: '/rama',
    label: 'سرزمین راما',
    kicker: 'آیندهٔ زیسته',
    description:
      'یک دنیای چرخان از دلِ ملاقات با راما؛ قارچ‌های نورانی، ذهنِ متصل، بدنِ ساختنی و خانه‌ای در ماه و مریخ.',
    tone: 'mint'
  },
  {
    key: 'blog',
    href: '/blog',
    label: 'نوشته‌ها',
    kicker: 'یادداشت',
    description: 'یادداشت‌های ذهنی، سفرها و روایت‌های کوتاه؛ هرچه از دل تجربه بیرون آمده است.',
    tone: 'violet'
  },
  {
    key: 'experiences',
    href: '/experiences',
    label: 'تجربه‌ها',
    kicker: 'زیسته',
    description: 'چیزهایی که زیسته‌ام و یاد گرفته‌ام — در هر قالبی که با آن جور بوده.',
    tone: 'peach'
  },
  {
    key: 'concepts',
    href: '/concepts',
    label: 'مفاهیم',
    kicker: 'واژه‌نامه',
    description: 'واژه‌هایی که در نوشته‌ها زیاد به کارشان می‌برم و اینجا با هم معنی‌شان می‌کنیم.',
    tone: 'orchid'
  },
  {
    key: 'charter',
    href: '/charter',
    label: 'مرام‌نامه',
    kicker: 'سند زنده',
    description: 'چارچوبی برای ساختن و نگه‌داشتن یک رابطهٔ بالغ؛ هفده اصل در شش حوزه.',
    tone: 'violet'
  },
  {
    key: 'rhythm',
    href: '/rhythm',
    label: 'ریتم روز',
    kicker: '۱۷ ساعت',
    description: 'روزه، یوگا، خواندن و موسیقی؛ چهار تکراری که شکل روز را می‌سازند.',
    tone: 'mint'
  },
  {
    key: 'playbook',
    href: '/playbook',
    label: 'پلی‌بوک زندگی',
    kicker: 'چارچوب',
    description: 'چارچوب‌های فکر کردن، ران‌بوک‌های اجرا و فرآیندهایی که خودکار شده‌اند.',
    tone: 'mint'
  },
  {
    key: 'architecture',
    href: '/architecture',
    label: 'معماری',
    kicker: 'سلیقه و فضا',
    description: 'معماری‌هایی که دوست دارم؛ از بتنِ عریانِ بروتالیسم تا آرامشِ گرمِ ژاپندی.',
    tone: 'peach'
  }
]
