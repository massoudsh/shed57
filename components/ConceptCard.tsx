import Link from 'next/link'
import { mediaLabels, type ConceptMedia } from '@/lib/concept-types'

export interface ConceptCardData {
  slug: string
  title: string
  summary: string
  dateLabel: string
  dateISO: string
  tags: string[]
  media: ConceptMedia
  image?: string
  imageAlt?: string
}

export function ConceptCard({ concept }: { concept: ConceptCardData }) {
  return (
    <Link href={`/concepts/${concept.slug}`} className="concept-card glass">
      {concept.image ? (
        <span className="concept-card__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={concept.image} alt={concept.imageAlt ?? ''} loading="lazy" />
        </span>
      ) : null}

      <span className="concept-card__badge">{mediaLabels[concept.media]}</span>

      <h3 className="concept-card__title">{concept.title}</h3>
      {concept.summary ? <p className="concept-card__summary">{concept.summary}</p> : null}

      <div className="post-card__meta">
        <time dateTime={concept.dateISO}>{concept.dateLabel}</time>
        {concept.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span className="tag">{concept.tags[0]}</span>
          </>
        ) : null}
      </div>
    </Link>
  )
}
