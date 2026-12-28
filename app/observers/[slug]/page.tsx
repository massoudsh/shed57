import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleHead } from '@/components/ArticleHead'
import { ShareActions } from '@/components/ShareActions'
import { formatDate } from '@/lib/format'
import { getObservation, getObservationSlugs } from '@/lib/observers'
import { pageMetadata } from '@/lib/seo'

interface ObserverPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getObservationSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ObserverPageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getObservation(slug)
  if (!entry) return {}
  return pageMetadata({
    title: entry.title,
    description: entry.summary,
    path: `/observers/${entry.slug}`,
    type: 'article',
    publishedTime: entry.date.toISOString()
  })
}

export default async function ObserverPage({ params }: ObserverPageProps) {
  const { slug } = await params
  const entry = getObservation(slug)
  if (!entry) notFound()

  return (
    <article className="article">
      <ArticleHead
        backHref="/observers"
        backLabel="همهٔ مشاهدات"
        kicker={<span className="observer-badge">{entry.observer}</span>}
        title={entry.title}
        lede={entry.summary}
        meta={
          <>
            <time dateTime={entry.date.toISOString()}>{formatDate(entry.date)}</time>
            {entry.system ? (
              <>
                <span className="meta-dot" aria-hidden="true">
                  ·
                </span>
                <span>{entry.system}</span>
              </>
            ) : null}
          </>
        }
      />

      <div className="article__body glass observer-body">
        <p className="observer-log">
          <span className="observer-log__label">ثبت شد</span>
          <span className="observer-log__text">
            {entry.system ?? 'مشاهده‌ای از ناظر'}
          </span>
        </p>

        <div className="observer-note">
          {entry.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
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

        <ShareActions title={entry.title} path={`/observers/${entry.slug}`} />

        <p className="observer-back">
          <Link className="btn btn--glass" href="/observers">
            بازگشت به مشاهدات
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </article>
  )
}
