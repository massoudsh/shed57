'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/components/ThemeToggle'
import { site } from '@/lib/site'

export function Nav() {
  const pathname = usePathname() || '/'

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link className="nav__brand" href="/" aria-label={site.title}>
          <span className="nav__orb" aria-hidden="true" />
          <span>{site.title}</span>
        </Link>

        <nav aria-label="ناوبری اصلی" className="nav__links">
          {site.nav.map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className="nav__link"
                data-active={active}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}
