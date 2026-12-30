export const site = {
  title: 'سوله ۵۷',
  shortTitle: '۵۷',
  description: 'کارگاه شخصیِ فکر، تصویر و صدا، یادداشت‌هایی دربارهٔ ذهن، سفر و تجربه‌های زیسته.',
  url: 'https://massoud.dev',
  author: 'مسعود شمیرانی',
  nav: [
    { label: 'خانه', href: '/' },
    { label: 'راما', href: '/rama' },
    { label: 'نوشته‌ها', href: '/blog' },
    { label: 'تجربه‌ها', href: '/experiences' },
    { label: 'مفاهیم', href: '/concepts' },
    { label: 'ریتم روز', href: '/rhythm' },
    { label: 'فکرگاه', href: '/fekrgah' },
    { label: 'دفترچهٔ زندگی', href: '/playbook' },
    { label: 'معماری', href: '/architecture' },
    { label: 'ناظرها', href: '/observers' },
    { label: 'جست‌وجو', href: '/search' },
    { label: 'دربارهٔ من', href: '/about' }
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/massoudsh' },
    { label: 'Telegram', href: 'https://t.me/massoudshemirani' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/massoudshemirani/' }
  ],
  // Details printed on the visit card. Fill `email` and `role` to show them;
  // anything left empty is simply not rendered and not written into the vCard.
  card: {
    name: 'مسعود شمیرانی',
    nameEn: 'Massoud Shemirani',
    role: '',
    email: '',
    site: 'massoud.dev'
  }
} as const
