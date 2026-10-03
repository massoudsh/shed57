export type Language = 'fa' | 'en'

export const translations = {
  fa: {
    home: {
      title: 'سوله ۵۷',
      description: 'سوله ۵۷؛ یادداشت‌هایی درباره ذهن، آگاهی، سفرهای درونی و تجربه‌های زیسته.',
      readBlog: 'خواندن هذیان',
      viewProjects: 'مشاهده پروژه‌ها',
      aboutShed: 'درباره سوله',
      latestPosts: 'آخرین نوشته‌ها',
      viewArchive: 'ورود به آرشیو',
      focusAreas: 'تمرکز این روزها'
    },
    blog: {
      title: 'هذیان',
      back: 'بازگشت به خانه'
    }
  },
  en: {
    home: {
      title: 'Shed 57',
      description:
        'Shed 57 — notes on mind, awareness, inner journeys, and lived experience.',
      readBlog: 'Read the blog',
      viewProjects: 'View projects',
      aboutShed: 'About Shed 57',
      latestPosts: 'Latest posts',
      viewArchive: 'View archive',
      focusAreas: 'Focus lately'
    },
    blog: {
      title: 'Blog',
      back: 'Back home'
    }
  }
} as const

export function getTranslations(lang: Language) {
  return translations[lang]
}
