'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteConfig } from '@/lib/site-config'
import { ThemeToggle } from '@/components/ThemeProvider'

interface SiteHeaderProps {
  isRTL: boolean
}

export function SiteHeader({ isRTL }: SiteHeaderProps) {
  const pathname = usePathname() || '/'

  return (
    <header className="editorial-header">
      <div className="editorial-toolbar">
        <Link className="editorial-brand" href={isRTL ? '/' : '/en'} aria-label={isRTL ? 'سوله ۵۷' : 'Shed 57'}>
          <span className="brand-number">{isRTL ? '۵۷' : '57'}</span>
        </Link>
        <div className="editorial-actions">
          <Link href="/search" className="vf-btn vf-btn--outline vf-btn--sm">
            {isRTL ? 'جست‌وجو' : 'Search'}
          </Link>
          <Link href={isRTL ? '/en' : '/'} className="vf-btn vf-btn--ghost vf-btn--sm">
            {isRTL ? 'EN' : 'FA'}
          </Link>
          <ThemeToggle isRTL={isRTL} />
        </div>
      </div>
      <nav aria-label={isRTL ? 'ناوبری اصلی' : 'Main navigation'} className="editorial-nav">
        {siteConfig.header.menu.map((item) => {
          const current =
            pathname === item.link || pathname.startsWith(`${item.link}/`) ? 'page' : undefined
          return (
            <Link key={item.link} href={item.link} aria-current={current}>
              {item.title}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
