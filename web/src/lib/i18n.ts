export type Language = 'fa' | 'en'

export interface HomeCopy {
  title: string
  description: string
  eyebrow: string
  readBlog: string
  viewProjects: string
  aboutShed: string
  aboutParagraphs: string[]
  aboutCta: string
  focusAreasTitle: string
  focusAreas: { title: string; description: string; icon: string }[]
  featuredSoundLabel: string
  featuredSoundTitle: string
  featuredSoundDescription: string
  hearMore: string
  mediaAria: string
  avatarAlt: string
  migrationNote: string
}

const copy: Record<Language, HomeCopy> = {
  fa: {
    title: 'سوله ۵۷',
    description: 'سوله ۵۷؛ یادداشت‌هایی درباره ذهن، آگاهی، سفرهای درونی و تجربه‌های زیسته.',
    eyebrow: 'کارگاه شخصیِ فکر، تصویر و صدا',
    readBlog: 'خواندن هذیان',
    viewProjects: 'مشاهده پروژه‌ها',
    aboutShed: 'درباره سوله',
    aboutParagraphs: [
      'اینجا کارگاه شخصی من است؛ جایی برای ثبت مواجهه‌ها، روایت‌های ذهنی و جست‌وجوی آگاهی. سوله ۵۷ یادداشت‌هایی درباره زندگی، علم، سفر و صداهایی است که در میان سکوت می‌پیچند.',
      'هر نسخه ادامه‌ای است بر نسخه‌های قبل؛ بازنویسی مداوم جهان‌های درونی. اگر این مسیر برای شما هم آشناست، در هذیان همراهم بمانید.',
    ],
    aboutCta: 'درباره من',
    focusAreasTitle: 'تمرکز این روزها',
    focusAreas: [
      {
        title: 'سوله ۵۷',
        description: 'یادداشت‌های ذهنی، سوره‌های شخصی و روایت‌های یک ذهن بی‌قرار.',
        icon: '📝',
      },
      {
        title: 'هوش و بدن',
        description: 'کاوش در پیوند آگاهی، علوم اعصاب، هوش مصنوعی و بدن انسان.',
        icon: '🧠',
      },
      {
        title: 'سفر و مشاهده',
        description: 'خاطرات سفر، مواجهه با شهرها و تماشای جهان از قاب ذهن.',
        icon: '✈️',
      },
    ],
    featuredSoundLabel: 'صدای منتخب',
    featuredSoundTitle: 'رستگاری در سوئه چاله',
    featuredSoundDescription:
      'یک قطعه صوتی شخصی برای ورود به جهان سوله ۵۷؛ صدا، مکث و روایت.',
    hearMore: 'شنیدن صداهای بیشتر',
    mediaAria: 'تصاویر منتخب مسعود',
    avatarAlt: 'تصویر مسعود شمیرانی',
    migrationNote:
      'نسخهٔ آزمایشی Next.js — سایت زنده هنوز روی Astro است.',
  },
  en: {
    title: 'Shed 57',
    description: 'Shed 57; Notes on mind, consciousness, inner journeys and lived experiences.',
    eyebrow: 'A personal workshop of thought, image, and sound',
    readBlog: 'Read Blog',
    viewProjects: 'View Projects',
    aboutShed: 'About Shed',
    aboutParagraphs: [
      'This is my personal workshop; a place to record encounters, mental narratives, and the search for awareness. Shed 57 contains notes about life, science, travel, and voices that echo in silence.',
      'Each version is a continuation of the previous ones; a constant rewriting of inner worlds. If this path resonates with you, stay with me in the blog.',
    ],
    aboutCta: 'About Me',
    focusAreasTitle: 'Current Focus',
    focusAreas: [
      {
        title: 'Shed 57',
        description: 'Mental notes, personal narratives, and stories of a restless mind.',
        icon: '📝',
      },
      {
        title: 'Mind & Body',
        description:
          'Exploring the connection between consciousness, neuroscience, AI, and the human body.',
        icon: '🧠',
      },
      {
        title: 'Travel & Observation',
        description:
          'Travel memories, encounters with cities, and viewing the world through the lens of the mind.',
        icon: '✈️',
      },
    ],
    featuredSoundLabel: 'Featured sound',
    featuredSoundTitle: 'Redemption in Sueh Chaleh',
    featuredSoundDescription:
      'A personal audio piece for entering Shed 57; voice, pause, and narration.',
    hearMore: 'Hear more sounds',
    mediaAria: 'Selected personal images',
    avatarAlt: 'Massoud Shemirani portrait',
    migrationNote: 'Next.js preview scaffold — live site remains on Astro.',
  },
}

export function getHomeCopy(lang: Language = 'fa'): HomeCopy {
  return copy[lang]
}
