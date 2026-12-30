'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { sectionGroups } from '@/lib/sections'
import { site } from '@/lib/site'

function isActive(pathname: string, href: string): boolean {
  return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
}

export function Nav() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)

  const menuButton = useRef<HTMLButtonElement>(null)

  // Close the mobile sheet whenever navigation happens.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav">
      <div className="nav__bar glass">
        <Link className="brand" href="/" aria-label={`${site.title} — خانه`}>
          <span className="brand__mark" aria-hidden="true">
            {site.shortTitle}
          </span>
          <span className="brand__name">{site.title}</span>
        </Link>

        <nav aria-label="ناوبری اصلی" className="nav__links">
          {sectionGroups.map((group) => (
            <Link key={group.id} href={`/#${group.id}`} className="nav__link">
              {group.label}
            </Link>
          ))}
          <Link href="/about" className="nav__link" aria-current={pathname === '/about' ? 'page' : undefined}>
            دربارهٔ من
          </Link>
        </nav>

        <div className="nav__actions">
          <Link
            href="/search"
            className="nav__icon nav__search"
            aria-label="جست‌وجو در سایت"
            title="جست‌وجو"
            data-active={pathname === '/search'}
            aria-current={pathname === '/search' ? 'page' : undefined}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.2 4.2" />
            </svg>
          </Link>

          <ThemeToggle />

          <button
            type="button"
            className="nav__icon nav__menu-btn"
            ref={menuButton}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'بستن منو' : 'باز کردن منو'}
          >
            {open ? (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="nav__scrim"
            aria-label="بستن منو"
            tabIndex={-1}
            onClick={() => setOpen(false)}
          />
          <div id="mobile-menu" className="nav__sheet glass">
            <nav aria-label="ناوبری موبایل" className="nav__sheet-links">
              {sectionGroups.map((group) => (
                <div key={group.id} role="group" aria-labelledby={`menu-${group.id}`}>
                  <p id={`menu-${group.id}`} className="nav__group-label">{group.label}</p>
                  {group.items.map((item) => (
                    <Link key={item.href} href={item.href} className="nav__sheet-link"
                      data-active={isActive(pathname, item.href) && !(item.key === 'playbook' && pathname === '/playbook/charter')}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/about" className="nav__sheet-link" onClick={() => setOpen(false)}>
                دربارهٔ من
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  )
}
