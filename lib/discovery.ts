import { sections } from '@/lib/sections'

// Landing pages can be discovered without pretending to be dated publications.
export const discoveryPages = [
  { href: '/', search: false, sitemap: true },
  ...sections.map((section) => ({
    href: section.href,
    title: section.label,
    summary: section.description,
    kind: section.key === 'rhythm' || section.key === 'fekrgah' ? 'tool' as const : 'page' as const,
    search: section.key === 'rama' || section.key === 'charter' || section.key === 'rhythm' || section.key === 'fekrgah',
    sitemap: true
  })),
  { href: '/about', search: false, sitemap: true },
  {
    href: '/magazine/raw-cold-seafood',
    title: 'ماهیِ سردِ خام، به روایت سرآشپز مکس',
    summary:
      'آشپزخانهٔ سرآشپز مکس در سرزمین راما: دستورِ کاملِ بشقابِ ماهیِ سردِ خام با مقدارِ دقیق مواد و شش مرحلهٔ آماده‌سازی.',
    kind: 'page' as const,
    search: true,
    sitemap: true
  },
  { href: '/search', search: false, sitemap: false }
]
