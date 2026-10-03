export const siteConfig = {
  title: 'سوله ۵۷',
  author: 'سوله ۵۷',
  description:
    'سوله ۵۷؛ یادداشت‌هایی درباره ذهن، آگاهی، سفرهای درونی و تجربه‌های زیسته.',
  url: 'https://massoud.dev',
  favicon: '/favicon/favicon.ico',
  blogPageSize: 8,
  header: {
    menu: [
      { title: 'هذیان', link: '/blog' },
      { title: 'نویسنده‌ها', link: '/writers' },
      { title: 'پروژه‌ها', link: '/projects' },
      { title: 'ران‌بوک', link: '/runbook' },
      { title: 'آوا', link: '/voice' },
      { title: 'نقاشی‌ها', link: '/drawings' },
      { title: 'پرتره', link: '/portrait' },
      { title: 'سفرها', link: '/trips' },
      { title: 'استایل', link: '/fashion' },
      { title: 'من کیستم؟', link: '/about' },
      { title: 'دونیت', link: '/donate' }
    ]
  },
  footer: {
    social: [
      { label: 'GitHub', href: 'https://github.com/massoudsh' },
      { label: 'Telegram', href: 'https://t.me/massoudshemirani' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/massoudshemirani/' }
    ]
  }
} as const
