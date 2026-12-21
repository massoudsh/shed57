import type { Metadata } from 'next'
import Link from 'next/link'
import { faDigits } from '@/lib/persian'
import { sections } from '@/lib/sections'

export const metadata: Metadata = {
  title: 'صفحه پیدا نشد'
}

export default function NotFound() {
  return (
    <section className="not-found glass" aria-labelledby="not-found-title">
      <span className="not-found__code" aria-hidden="true">
        {faDigits(404)}
      </span>
      <h1 id="not-found-title" className="not-found__title">
        این صفحه اینجا نیست
      </h1>
      <p className="not-found__lede">
        شاید نشانی عوض شده یا هرگز وجود نداشته. از یکی از بخش‌های زیر ادامه بده؛
        یا از صفحهٔ اصلی شروع کن.
      </p>

      <div className="hero__actions">
        <Link className="btn btn--primary" href="/">
          بازگشت به خانه
          <span aria-hidden="true">←</span>
        </Link>
        <Link className="btn btn--glass" href="/search">
          جست‌وجو در سایت
        </Link>
      </div>

      <nav className="not-found__links" aria-label="بخش‌های سایت">
        {sections.map((section) => (
          <Link key={section.key} href={section.href} className="pill-link">
            {section.label}
          </Link>
        ))}
      </nav>
    </section>
  )
}
