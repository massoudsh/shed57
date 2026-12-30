import Link from 'next/link'
import { faDigits } from '@/lib/persian'
import { sectionGroups } from '@/lib/sections'
import { site } from '@/lib/site'

export function Footer() {
  const year = faDigits(new Date().getFullYear())

  return (
    <footer className="footer">
      <div className="footer__inner glass">
        <div className="footer__brand">
          <Link className="brand brand--footer" href="/" aria-label={`${site.title} — خانه`}>
            <span className="brand__mark" aria-hidden="true">
              {site.shortTitle}
            </span>
            <span className="brand__name">{site.title}</span>
          </Link>
          <p className="footer__tagline">{site.description}</p>
        </div>

        <nav className="footer__col" aria-label="بخش‌های سوله">
          {sectionGroups.map((group) => (
            <div key={group.id} className="footer__group">
              <h2 className="footer__heading">{group.label}</h2>
              <ul className="footer__list">
                {group.items.map((section) => (
                  <li key={section.key}><Link href={section.href}>{section.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__col">
          <h2 className="footer__heading">بیشتر</h2>
          <ul className="footer__list">
            <li>
              <Link href="/search">جست‌وجو</Link>
            </li>
            <li>
              <Link href="/about">دربارهٔ من</Link>
            </li>
            <li>
              <a href="/feed.xml" type="application/rss+xml">
                خوراک RSS
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="footer__heading">شبکه‌ها</h2>
          <ul className="footer__list">
            {site.social.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer noopener">
                  {item.label}
                  <span className="footer__external" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {year} {site.author}
        </p>
        <p className="footer__colophon">سوله ۵۷ · کارگاه شخصی فکر، تصویر و صدا</p>
      </div>
    </footer>
  )
}
