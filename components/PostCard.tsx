import Link from 'next/link'
import { formatDate, formatReadingTime, type PostMeta } from '@/lib/posts'

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-card glass">
      <h3 className="post-card__title">{post.title}</h3>
      {post.description ? <p className="post-card__desc">{post.description}</p> : null}
      <div className="post-card__meta">
        <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
        <span aria-hidden>·</span>
        <span>{formatReadingTime(post.readingMinutes)}</span>
        {post.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span className="tag">{post.tags[0]}</span>
          </>
        ) : null}
      </div>
    </Link>
  )
}
