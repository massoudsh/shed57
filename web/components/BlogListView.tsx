import Link from 'next/link'
import { getAllPosts, getUniqueTags } from '@/lib/blog'
import { formatPostDate, paginatePosts, type BlogPostMeta } from '@/lib/blog-shared'
import { formatReadingTime } from '@/lib/reading'
import { siteConfig } from '@/lib/site-config'

interface BlogListViewProps {
  page: number
}

export function BlogListView({ page }: BlogListViewProps) {
  const posts = getAllPosts()
  const { items, pagination } = paginatePosts(posts, page, siteConfig.blogPageSize)
  const tags = getUniqueTags()

  return (
    <main className="blog-trippy blog-chroma mt-6 lg:mt-10">
      <div className="blog-chroma-atmosphere" aria-hidden="true">
        <div
          className="blog-chroma-atmosphere__panel blog-chroma-atmosphere__panel--a"
          style={{ backgroundImage: "url('/images/blog/ochre-earth.jpg')" }}
        />
        <div
          className="blog-chroma-atmosphere__panel blog-chroma-atmosphere__panel--b"
          style={{ backgroundImage: "url('/images/blog/color-strata.jpg')" }}
        />
        <div
          className="blog-chroma-atmosphere__panel blog-chroma-atmosphere__panel--c"
          style={{ backgroundImage: "url('/images/blog/chroma-wash.jpg')" }}
        />
        <div className="blog-chroma-atmosphere__veil" />
      </div>

      <div id="content-header" className="animate">
        <h1 className="mb-6 mt-6 text-3xl font-medium sm:mt-10">هذیان</h1>
      </div>
      {items.length === 0 ? (
        <p>هنوز نوشته‌ای منتشر نشده است.</p>
      ) : (
        <div className="blog-chroma-grid grid gap-y-16 sm:grid-cols-[3fr_1fr] sm:gap-x-8">
          <section aria-label="Blog posts list" className="animate" id="content">
            <div className="mb-3 flex flex-col justify-between text-sm sm:mb-5 sm:flex-row">
              <span className="text-muted-foreground">
                صفحه {pagination.page} — {items.length} از {pagination.total} نوشته
              </span>
              <Link aria-label="View all blog by years" href="/archives">
                آرشیو سالانه ←
              </Link>
            </div>
            <ul className="flex flex-col gap-y-4 text-start">
              {items.map((post) => (
                <PostPreviewCard key={post.slug} post={post} detailed />
              ))}
            </ul>
            <BlogPaginator page={pagination.page} totalPages={pagination.totalPages} />
          </section>
          {tags.length > 0 ? (
            <aside className="animate" id="sidebar">
              <h2 className="mb-4 flex items-center text-lg font-semibold">برچسب‌ها</h2>
              <ul className="flex flex-wrap gap-2">
                {tags.map(({ tag }) => (
                  <li key={tag}>
                    <Link
                      href={`/tags/${encodeURIComponent(tag)}`}
                      className="vf-btn vf-btn--outline vf-btn--sm"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
              <span className="mt-4 block sm:text-end">
                <Link href="/tags">همه برچسب‌ها ←</Link>
              </span>
            </aside>
          ) : null}
        </div>
      )}
    </main>
  )
}

function PostPreviewCard({ post, detailed }: { post: BlogPostMeta; detailed?: boolean }) {
  return (
    <li className="vf-card trippy-liquid p-4">
      <Link href={`/blog/${post.slug}`} className="block space-y-2">
        <h2 className={`font-semibold text-foreground ${detailed ? 'text-xl' : ''}`}>
          {post.title}
        </h2>
        <p className="text-muted-foreground">{post.description}</p>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={post.publishDate.toISOString()}>
            {formatPostDate(post.publishDate, 'fa')}
          </time>
          <span aria-hidden>·</span>
          <span>{formatReadingTime(post.readingMinutes ?? 1, 'fa')}</span>
        </div>
      </Link>
    </li>
  )
}

function BlogPaginator({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null
  const prev = page > 1 ? (page === 2 ? '/blog' : `/blog/${page - 1}`) : null
  const next = page < totalPages ? `/blog/${page + 1}` : null
  return (
    <nav className="mt-8 flex justify-between text-sm" aria-label="Pagination">
      {prev ? <Link href={prev}>← نوشته‌های قبلی</Link> : <span />}
      {next ? <Link href={next}>نوشته‌های بعدی →</Link> : <span />}
    </nav>
  )
}
