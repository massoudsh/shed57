import Link from 'next/link'
import type { ReactNode } from 'react'

interface ArticleHeadProps {
  backHref: string
  backLabel: string
  /** Badges, media labels, or other small markers above the title. */
  kicker?: ReactNode
  /** Extra class for the title, e.g. a display typeface. */
  titleClassName?: string
  title: string
  lede?: ReactNode
  meta?: ReactNode
}

/** Shared header for every article-style page (posts, experiences, concepts, playbooks, architecture). */
export function ArticleHead({
  backHref,
  backLabel,
  kicker,
  titleClassName,
  title,
  lede,
  meta
}: ArticleHeadProps) {
  return (
    <header className="article__head glass">
      <Link className="article__back" href={backHref}>
        <span aria-hidden="true">→</span>
        {backLabel}
      </Link>

      {kicker ? <div className="article__kicker">{kicker}</div> : null}

      <h1 className={`article__title${titleClassName ? ` ${titleClassName}` : ''}`}>{title}</h1>
      {lede ? <p className="article__lede">{lede}</p> : null}

      {meta ? <div className="article__meta">{meta}</div> : null}
    </header>
  )
}

/** Dot-separated pieces of article metadata. */
export function MetaDot() {
  return (
    <span className="meta-dot" aria-hidden="true">
      ·
    </span>
  )
}

/** Tag chips shared by all article headers. */
export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null
  return (
    <ul className="tag-list" aria-label="برچسب‌ها">
      {tags.map((tag) => (
        <li key={tag}>#{tag}</li>
      ))}
    </ul>
  )
}
