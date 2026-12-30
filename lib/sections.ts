// Client-safe registry for the main sections of the site. Used by the home
// bento, the footer, and anywhere a section needs a label + one-line pitch.

import type { Tone } from '@/lib/search-types'

export interface SiteSection {
  key:
    | 'charter'
    | 'rama'
    | 'blog'
    | 'experiences'
    | 'concepts'
    | 'playbook'
    | 'architecture'
    | 'rhythm'
    | 'fekrgah'
    | 'observers'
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
      'یک دنیای چرخان از دلِ ملاقات با راما؛ تصویرهایی از آینده‌ای که دلم می‌خواهد در آن زندگی کنم.',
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
    key: 'rhythm',
    href: '/rhythm',
    label: 'ریتم روز',
    kicker: '۱۷ ساعت',
    description: 'روزه، یوگا، خواندن و موسیقی؛ چهار تکراری که شکل روز را می‌سازند.',
    tone: 'mint'
  },
  {
    key: 'fekrgah',
    href: '/fekrgah',
    label: 'فکرگاه',
    kicker: 'مغزِ جمعی',
    description:
      'فکرت را می‌گذاری، هم‌فکر از زاویه‌های تازه نگاهش می‌کند و حلقه جلو می‌رود؛ نورون‌ها روشن می‌شوند و نامه‌ای از فکرت برمی‌گردد.',
    tone: 'orchid'
  },
  {
    key: 'playbook',
    href: '/playbook',
    label: 'دفترچهٔ زندگی',
    kicker: 'چارچوب',
    description: 'چارچوب‌های فکر کردن، دستورالعمل‌های اجرا و فرآیندهایی که خودکار شده‌اند.',
    tone: 'mint'
  },
  {
    key: 'observers',
    href: '/observers',
    label: 'ناظرها',
    kicker: 'دفترچهٔ ناظر',
    description:
      'موجوداتی آرام و کچل که پشت شیشهٔ پنجره ایستاده‌اند و هر انحرافِ خطِ زمان را ثبت می‌کنند؛ سرد، بی‌حس و بی‌رمق.',
    tone: 'mint'
  },
  {
    key: 'charter',
    href: '/playbook/charter',
    label: 'مرام‌نامه',
    kicker: 'اصول',
    description: 'اصولی برای رابطه و همکاری، همراه با آزمایشگاه تعادل.',
    tone: 'violet'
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

function sectionGroup(id: string, label: string, keys: SiteSection['key'][]) {
  return { id, label, items: keys.map((key) => {
    const section = sections.find((item) => item.key === key)
    if (!section) throw new Error(`Unknown section: ${key}`)
    return section
  }) }
}

export const sectionGroups = [
  sectionGroup('read', 'خواندن', ['blog', 'concepts', 'experiences', 'playbook', 'charter']),
  sectionGroup('world', 'کشف دنیا', ['rama', 'observers', 'architecture']),
  sectionGroup('tools', 'ابزارها', ['fekrgah', 'rhythm'])
]
