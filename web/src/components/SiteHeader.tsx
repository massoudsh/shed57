import Link from 'next/link'

import { site } from '@/lib/site'

const menus = {
  fa: site.menu,
  en: [
    { title: 'Blog', href: '/en/blog' },
    { title: 'Projects', href: '/en/projects' },
    { title: 'Voice', href: '/en/voice' },
    { title: 'About', href: '/en/about' },
  ],
} as const

type SiteHeaderProps = {
  locale?: 'fa' | 'en'
}

export function SiteHeader({ locale = 'fa' }: SiteHeaderProps) {
  const menu = menus[locale]
  const homeHref = locale === 'en' ? '/en' : '/'
  const brand = locale === 'en' ? site.titleEn : site.title

  return (
    <header className="site-header">
      <Link href={homeHref} className="brand">
        <span className="brand-number" aria-hidden>
          {locale === 'en' ? '57' : '۵۷'}
        </span>
        <span className="brand-name">{brand}</span>
      </Link>
      <nav aria-label={locale === 'en' ? 'Main menu' : 'منوی اصلی'}>
        {menu.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.title}
          </Link>
        ))}
        {locale === 'fa' ? (
          <Link href="/en" className="lang-switch" hrefLang="en">
            EN
          </Link>
        ) : (
          <Link href="/" className="lang-switch" hrefLang="fa">
            FA
          </Link>
        )}
      </nav>
    </header>
  )
}
