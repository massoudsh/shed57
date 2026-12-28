import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleHead, MetaDot, TagList } from '@/components/ArticleHead'
import { Prose } from '@/components/Prose'
import { ReadingProgress } from '@/components/ReadingProgress'
import { ShareActions } from '@/components/ShareActions'
import { getConceptsInText } from '@/lib/concepts'
import { formatDate, formatReadingTime } from '@/lib/format'
import { getAdjacentPosts, getPost, getPostSlugs } from '@/lib/posts'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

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
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date.toISOString()
  })
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const mentioned = getConceptsInText(`${post.title}\n${post.content}`)
  const { newer, older } = getAdjacentPosts(post.slug)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    inLanguage: 'fa-IR',
    author: { '@type': 'Person', name: site.author },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`
  }

  return (
    <>
      <ReadingProgress />

      <article className="article">
        <ArticleHead
          backHref="/blog"
          backLabel="همهٔ نوشته‌ها"
          kicker={
            <span className="badge" data-tone="violet">
              {post.tags[0] ?? 'یادداشت'}
            </span>
          }
          title={post.title}
          titleClassName={
            post.displayFont === 'nastaliq' ? 'article__title--nastaliq' : undefined
          }
          lede={post.description || undefined}
          meta={
            <>
              <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
              <MetaDot />
              <span>{formatReadingTime(post.readingMinutes)}</span>
              {post.tags.length > 0 ? (
                <>
                  <MetaDot />
                  <TagList tags={post.tags} />
                </>
              ) : null}
            </>
          }
        />

        <div
          className={`article__body glass${post.displayFont ? ` article__body--${post.displayFont}` : ''}`}
        >
          <Prose content={post.content} />

          <ShareActions title={post.title} path={`/blog/${post.slug}`} />

          {mentioned.length > 0 ? (
            <aside className="article-concepts" aria-label="مفاهیم این نوشته">
              <span className="article-concepts__label">مفاهیم این نوشته</span>
              <div className="article-concepts__links">
                {mentioned.map((concept) => (
                  <Link
                    key={concept.slug}
                    className="pill-link"
                    href={`/concepts/${concept.slug}`}
                  >
                    {concept.title}
                  </Link>
                ))}
              </div>
            </aside>
          ) : null}
        </div>

        {newer || older ? (
          <nav className="post-nav" aria-label="نوشته‌های دیگر">
            {newer ? (
              <Link className="post-nav__item glass" href={`/blog/${newer.slug}`}>
                <span className="post-nav__dir">تازه‌تر ←</span>
                <span className="post-nav__title">{newer.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {older ? (
              <Link
                className="post-nav__item post-nav__item--end glass"
                href={`/blog/${older.slug}`}
              >
                <span className="post-nav__dir">→ قدیمی‌تر</span>
                <span className="post-nav__title">{older.title}</span>
              </Link>
            ) : null}
          </nav>
        ) : null}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </article>
    </>
  )
}
