import Link from 'next/link'

export type BadgeTone = 'violet' | 'cyan' | 'fuchsia'

export interface CollectionItem {
  slug: string
  href: string
  title: string
  summary: string
  badge?: string
  badgeTone?: BadgeTone
  filterKey: string
  dateLabel: string
  dateISO: string
  tags: string[]
  image?: string
  imageAlt?: string
  meta?: string
}

export function CollectionCard({ item }: { item: CollectionItem }) {
  return (
    <Link href={item.href} className="concept-card glass">
      {item.image ? (
        <span className="concept-card__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.imageAlt ?? ''} loading="lazy" />
        </span>
      ) : null}

      <span className="concept-card__badge" data-tone={item.badgeTone ?? 'cyan'}>
        {item.badge ?? item.tags[0] ?? 'یادداشت'}
      </span>

      <h3 className="concept-card__title">{item.title}</h3>
      {item.summary ? <p className="concept-card__summary">{item.summary}</p> : null}

      <div className="post-card__meta">
        <time dateTime={item.dateISO}>{item.dateLabel}</time>
        {item.meta ? (
          <>
            <span aria-hidden>·</span>
            <span>{item.meta}</span>
          </>
        ) : null}
        {item.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span className="tag">{item.tags[0]}</span>
          </>
        ) : null}
      </div>
    </Link>
  )
}
