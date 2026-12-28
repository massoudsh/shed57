import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllObservations } from '@/lib/observers'
import { faDigits, formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'مشاهدات ناظر',
  description:
    'دفترچهٔ ناظرها: موجوداتی آرام، کچل و کت‌پوش که فقط وقتی خطِ زمان از مسیرش منحرف می‌شود از پشت شیشهٔ پنجره بیرون می‌آیند و ثبتش می‌کنند.',
  path: '/observers'
})

export default function ObserversPage() {
  const entries = getAllObservations()

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">ناظرها</span>
        <h1 className="page-head__title">مشاهدات ناظر</h1>
        <p className="page-head__lede">
          ناظرها همیشه آن‌جا هستند؛ فقط وقتی دیده می‌شوند که نباید باشند — آرام، سرد،
          کت‌پوش، بی‌مو. این‌جا هر آنچه از انحرافِ خطِ زمان ثبت کرده‌اند می‌ماند: بی‌تغییر،
          بی‌حس، بی‌رمق.
        </p>
      </header>

      <section className="section" aria-label="فهرست مشاهدات">
        {entries.length > 0 ? (
          <ol className="observer-list">
            {entries.map((entry, index) => (
              <li key={entry.slug} className="observer-card glass">
                <div className="observer-card__head">
                  <span className="observer-card__num" aria-hidden="true">
                    {faDigits(entries.length - index)}
                  </span>
                  <span className="observer-card__badge">{entry.observer}</span>
                  <time className="observer-card__date" dateTime={entry.date.toISOString()}>
                    {formatDate(entry.date)}
                  </time>
                </div>
                <h2 className="observer-card__title">
                  <Link href={`/observers/${entry.slug}`}>{entry.title}</Link>
                </h2>
                <p className="observer-card__summary">{entry.summary}</p>
                {entry.body[0] ? (
                  <p className="observer-card__line">{entry.body[0]}</p>
                ) : null}
                <Link className="observer-card__more" href={`/observers/${entry.slug}`}>
                  خواندن مشاهده
                  <span aria-hidden="true">←</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty">هنوز مشاهده‌ای ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
