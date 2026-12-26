import Link from 'next/link'
import type { Tone } from '@/lib/search-types'

export type BadgeTone = Tone

export interface CollectionItem {
  slug: string
  href: string
  title: string
  summary: string
  badge?: string
  badgeTone?: Tone
  filterKey: string
  dateLabel: string
  dateISO: string
  tags: string[]
  image?: string
  imageAlt?: string
  meta?: string
}

export function CollectionCard({
  item,
  compact = false
}: {
  item: CollectionItem
  /** Listing style: drops the date and tag row to keep the card minimal. */
  compact?: boolean
}) {
  return (
    <Link
      href={item.href}
      className={`collection-card glass${compact ? ' collection-card--compact' : ''}`}
    >
      {item.image ? (
        <span className="collection-card__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.imageAlt ?? ''} loading="lazy" />
        </span>
      ) : null}

      <div className="collection-card__top">
        <span className="badge" data-tone={item.badgeTone ?? 'violet'}>
          {item.badge ?? item.tags[0] ?? 'یادداشت'}
        </span>
        {item.meta ? <span className="collection-card__hint">{item.meta}</span> : null}
      </div>

      <h3 className="collection-card__title">{item.title}</h3>
      {item.summary ? <p className="collection-card__summary">{item.summary}</p> : null}

      {compact ? (
        <div className="collection-card__meta">
          <span className="collection-card__go" aria-hidden="true">
            ←
          </span>
        </div>
      ) : (
        <div className="collection-card__meta">
          <time dateTime={item.dateISO}>{item.dateLabel}</time>
          {item.tags.length > 0 ? (
            <>
              <span aria-hidden="true">·</span>
              <span>#{item.tags[0]}</span>
            </>
          ) : null}
          <span className="collection-card__go" aria-hidden="true">
            ←
          </span>
        </div>
      )}
    </Link>
  )
}
