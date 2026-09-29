import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogListView } from '@/components/BlogListView'
import { Button } from '@/components/Button'
import { MarkdownContent } from '@/components/MarkdownContent'
import { SiteShell } from '@/components/SiteShell'
import { formatPostDate, getAllPosts, getPostBySlug, getPostSlugs } from '@/lib/blog'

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
    description: post.description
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

  const related = getAllPosts()
    .filter((item) => item.slug !== slug)
    .slice(0, 3)

  return (
    <SiteShell lang="fa">
      <article className="blog-trippy mt-6 lg:mt-10 max-w-3xl">
        <Button href="/blog" variant="ghost" size="sm">
          ← بازگشت به هذیان
        </Button>
        <header id="content-header" className="animate my-8 space-y-3">
          <h1>{post.title}</h1>
          <p className="text-muted-foreground">{post.description}</p>
          <time className="text-sm text-muted-foreground" dateTime={post.publishDate.toISOString()}>
            {formatPostDate(post.publishDate, 'fa')}
          </time>
        </header>
        <MarkdownContent content={post.content} />
        {related.length > 0 ? (
          <section className="mt-12 space-y-4">
            <h2 className="text-lg font-semibold">نوشته‌های مرتبط</h2>
            <ul className="space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <a href={`/blog/${item.slug}`} className="text-brand-link">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  )
}
