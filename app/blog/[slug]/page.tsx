import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Prose } from '@/components/Prose'
import { formatDate, formatReadingTime, getPost, getPostSlugs } from '@/lib/posts'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date.toISOString()
    }
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <article className="article glass">
      <Link className="article__back" href="/blog">
        → بازگشت به نوشته‌ها
      </Link>

      <h1 className="article__title">{post.title}</h1>

      <div className="article__meta">
        <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
        <span aria-hidden>·</span>
        <span>{formatReadingTime(post.readingMinutes)}</span>
        {post.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span>{post.tags.map((tag) => `#${tag}`).join('  ')}</span>
          </>
        ) : null}
      </div>

      <Prose content={post.content} />
    </article>
  )
}
