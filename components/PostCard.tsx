import Link from 'next/link'
import { formatDate, formatReadingTime } from '@/lib/format'
import type { PostMeta } from '@/lib/posts'

interface PostCardProps {
  post: PostMeta
  /** The wide hero card used for the newest post on the home page. */
  featured?: boolean
}

export function PostCard({ post, featured = false }: PostCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="post-card glass"
      data-featured={featured ? 'true' : undefined}
    >
      <div className="post-card__top">
        <span className="badge" data-tone="violet">
          {post.tags[0] ?? 'یادداشت'}
        </span>
        <time className="post-card__date" dateTime={post.date.toISOString()}>
          {formatDate(post.date)}
        </time>
      </div>

      <h3 className="post-card__title">{post.title}</h3>
      {post.description ? <p className="post-card__desc">{post.description}</p> : null}

      <div className="post-card__meta">
        <span>{formatReadingTime(post.readingMinutes)}</span>
        {post.tags.length > 1 ? (
          <>
            <span aria-hidden="true">·</span>
            <span>{post.tags.slice(1).map((tag) => `#${tag}`).join(' ')}</span>
          </>
        ) : null}
        <span className="post-card__go" aria-hidden="true">
          خواندن
          <span className="post-card__arrow">←</span>
        </span>
      </div>
    </Link>
  )
}
