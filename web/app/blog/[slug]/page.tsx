import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BlogListView } from '@/components/BlogListView'
import { Button } from '@/components/Button'
import { BulbIcon } from '@/components/BulbIcon'
import { MarkdownContent } from '@/components/MarkdownContent'
import { NewsletterSignup } from '@/components/NewsletterSignup'
import { ReadingProgress } from '@/components/ReadingProgress'
import { ShareActions } from '@/components/ShareActions'
import { SiteShell } from '@/components/SiteShell'
import {
  formatPostDate,
  getPostBySlug,
  getPostSlugs,
  getRelatedPosts
} from '@/lib/blog'
import { extractHeadings, formatReadingTime } from '@/lib/reading'
import { siteConfig } from '@/lib/site-config'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

function isBlogPageNumber(slug: string) {
  return /^\d+$/.test(slug)
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishDate.toISOString(),
      url: `${siteConfig.url}/blog/${slug}`
    }
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  if (isBlogPageNumber(slug)) {
    return (
      <SiteShell lang="fa">
        <BlogListView page={Number(slug)} />
      </SiteShell>
    )
  }

  const post = getPostBySlug(slug)
  if (!post) notFound()

  const headings = extractHeadings(post.content)
  const related = getRelatedPosts(slug, 3)
  const postUrl = `${siteConfig.url}/blog/${slug}`
  const minutes = post.readingMinutes ?? 1

  return (
    <SiteShell lang="fa">
      <article className="blog-trippy mt-6 lg:mt-10 max-w-3xl">
        <Button href="/blog" variant="ghost" size="sm">
          ← بازگشت به هذیان
        </Button>
        <header id="content-header" className="animate my-8 space-y-3">
          <h1>{post.title}</h1>
          <p className="text-muted-foreground">{post.description}</p>
          <div className="post-meta">
            <time dateTime={post.publishDate.toISOString()}>
              {formatPostDate(post.publishDate, 'fa')}
            </time>
            <span aria-hidden>·</span>
            <span className="post-meta__reading">
              <BulbIcon name="bulb-book" size={14} />
              {formatReadingTime(minutes, 'fa')}
            </span>
            {post.tags.length > 0 ? (
              <>
                <span aria-hidden>·</span>
                <span className="post-meta__tags">
                  {post.tags.map((tag) => (
                    <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                      #{tag}
                    </Link>
                  ))}
                </span>
              </>
            ) : null}
          </div>
        </header>

        <ReadingProgress headings={headings} />
        <MarkdownContent content={post.content} />

        <div className="mt-10 space-y-8">
          <ShareActions title={post.title} url={postUrl} />
          <NewsletterSignup />
        </div>

        {related.length > 0 ? (
          <section className="mt-12 space-y-4">
            <h2 className="text-lg font-semibold">نوشته‌های مرتبط</h2>
            <ul className="related-posts">
              {related.map((item) => (
                <li key={item.slug} className="vf-card p-4">
                  <Link href={`/blog/${item.slug}`} className="block space-y-1">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <span className="text-xs text-muted-foreground">
                      {formatReadingTime(item.readingMinutes ?? 1, 'fa')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  )
}
