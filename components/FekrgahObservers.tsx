import { faDigits } from '@/lib/persian'
import { formatDate } from '@/lib/format'
import type { ObserverEntry } from '@/lib/observers'

interface FekrgahObserversProps {
  entries: ObserverEntry[]
}

/**
 * The observers' notebook, folded into `/fekrgah`. Server component: the
 * observations live in `content/observers/*.md`, so the entries arrive as
 * plain data from the page. Each entry carries its slug as an anchor so old
 * `/observers/<slug>` links (and the `/blog/soleh-57` redirect) land here.
 */
export function FekrgahObservers({ entries }: FekrgahObserversProps) {
  if (entries.length === 0) return null

  return (
    <section
      id="nazeran"
      className="section fekrgah-observers"
      aria-labelledby="fekrgah-observers-title"
    >
      <div className="section__head">
        <div>
          <span className="section__kicker">دفترچهٔ ناظر</span>
          <h2 id="fekrgah-observers-title" className="section__title">
            ناظران
          </h2>
        </div>
        <p className="section__lede">
          ناظرها همیشه آن‌جا هستند؛ فقط وقتی دیده می‌شوند که نباید باشند — آرام، سرد، کت‌پوش،
          بی‌مو. هر آنچه از انحرافِ خطِ زمان ثبت کرده‌اند این‌جا مانده است: بی‌تغییر، بی‌حس،
          بی‌رمق.
        </p>
      </div>

      <div className="fekrgah-observers__list">
        {entries.map((entry, index) => (
          <article
            key={entry.slug}
            id={entry.slug}
            className="observer-body fekrgah-observer glass"
            aria-labelledby={`fekrgah-observer-${entry.slug}`}
          >
            <div className="fekrgah-observer__head">
              <span className="observer-badge">{entry.observer}</span>
              <span className="fekrgah-observer__index" aria-hidden="true">
                {faDigits(entries.length - index)}
              </span>
              <time className="observer-card__date" dateTime={entry.date.toISOString()}>
                {formatDate(entry.date)}
              </time>
            </div>

            <h3 id={`fekrgah-observer-${entry.slug}`} className="fekrgah-observer__title">
              {entry.title}
            </h3>
            {entry.summary ? (
              <p className="fekrgah-observer__summary">{entry.summary}</p>
            ) : null}

            <p className="observer-log">
              <span className="observer-log__label">ثبت شد</span>
              <span className="observer-log__text">
                {entry.system ?? 'مشاهده‌ای از ناظر'}
              </span>
            </p>

            <div className="observer-note">
              {entry.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {entry.quote ? (
              <blockquote className="observer-quote">
                <p>{entry.quote}</p>
              </blockquote>
            ) : null}

            {entry.tags.length > 0 ? (
              <p className="observer-tags">
                {entry.tags.map((tag) => (
                  <span key={tag} className="observer-tags__item">
                    #{tag}
                  </span>
                ))}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}