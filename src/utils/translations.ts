export type Language = 'fa' | 'en'

export interface Translations {
  // Navigation
  nav: {
    blog: string
    projects: string
    framework: string
    partnersHandbook: string
    voice: string
    drawings: string
    fashion: string
    about: string
  }
  // Homepage
  home: {
    title: string
    description: string
    readBlog: string
    viewProjects: string
    aboutShed: string
    aboutShedDesc: string
    latestPosts: string
    viewArchive: string
    focusAreas: string
  }
  // Common
  common: {
    search: string
    back: string
    continue: string
    readMore: string
    all: string
    filter: string
    date: string
    tags: string
  }
  // Search page
  search: {
    heading: string
    hint: string
    disabled: string
  }
}

export const translations: Record<Language, Translations> = {
  fa: {
    nav: {
      blog: 'هذیان',
      projects: 'پروژه‌ها',
      framework: 'چارچوب 18 ساعته',
      partnersHandbook: 'مرام نامه شرکا',
      voice: 'آوا',
      drawings: 'نقاشی‌ها',
      fashion: 'استایل',
      about: 'من کیستم؟'
    },
    home: {
      title: 'سوله ۵۷',
      description: 'سوله ۵۷؛ یادداشت‌هایی درباره ذهن، آگاهی، سفرهای درونی و تجربه‌های زیسته.',
      readBlog: 'خواندن هذیان',
      viewProjects: 'مشاهده پروژه‌ها',
      aboutShed: 'درباره سوله',
      aboutShedDesc:
        'اینجا کارگاه شخصی من است؛ جایی برای ثبت مواجهه‌ها، روایت‌های ذهنی و جست‌وجوی آگاهی.',
      latestPosts: 'آخرین نوشته‌ها',
      viewArchive: 'ورود به آرشیو',
      focusAreas: 'تمرکز این روزها'
    },
    common: {
      search: 'جستجو',
      back: 'بازگشت',
      continue: 'ادامه',
      readMore: 'ادامه مطلب',
      all: 'همه',
      filter: 'فیلتر',
      date: 'تاریخ',
      tags: 'برچسب‌ها'
    },
    search: {
      heading: 'جستجو',
      hint: 'عبارت یا کلمه‌ای برای جستجو در کل وبلاگ وارد کنید.',
      disabled: 'قابلیت جستجو غیرفعال است.'
    }
  },
  en: {
    nav: {
      blog: 'Blog',
      projects: 'Projects',
      framework: '18-Hour Framework',
      partnersHandbook: 'Partners Handbook',
      voice: 'Ava',
      drawings: 'Drawings',
      fashion: 'Style',
      about: 'Who Am I?'
    },
    home: {
      title: 'Shed 57',
      description: 'Shed 57; Notes on mind, consciousness, inner journeys and lived experiences.',
      readBlog: 'Read Blog',
      viewProjects: 'View Projects',
      aboutShed: 'About Shed',
      aboutShedDesc:
        'This is my personal workshop; a place to record encounters, mental narratives and the search for awareness.',
      latestPosts: 'Latest Posts',
      viewArchive: 'View Archive',
      focusAreas: 'Current Focus'
    },
    common: {
      search: 'Search',
      back: 'Back',
      continue: 'Continue',
      readMore: 'Read More',
      all: 'All',
      filter: 'Filter',
      date: 'Date',
      tags: 'Tags'
    },
    search: {
      heading: 'Search',
      hint: 'Enter a search term or phrase to search the whole blog.',
      disabled: 'Search is currently disabled.'
    }
  }
}

export function getTranslations(lang: Language): Translations {
  return translations[lang]
}

export function getLanguageFromPath(pathname: string): Language {
  return pathname.startsWith('/en') ? 'en' : 'fa'
}

export function getLocalizedPath(pathname: string, lang: Language): string {
  const cleanPath = pathname.replace(/^\/(en|fa)/, '')
  return lang === 'en' ? `/en${cleanPath}` : cleanPath
}
