import type { Metadata } from 'next'
import { PostCard } from '@/components/PostCard'
import { faDigits } from '@/lib/persian'
import { getAllPosts } from '@/lib/posts'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'نوشته‌ها',
  description: 'همهٔ یادداشت‌ها و روایت‌های سوله ۵۷ دربارهٔ ذهن، سفر و تجربه‌های زیسته.',
  path: '/blog'
})

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">یادداشت‌ها</span>
        <h1 className="page-head__title">نوشته‌ها</h1>
        <p className="page-head__lede">
          یادداشت‌های ذهنی، سفرها و روایت‌های کوتاه؛ هرچه از دل تجربه بیرون آمده است.
        </p>
        {posts.length > 0 ? (
          <p className="page-head__meta">{faDigits(posts.length)} نوشتهٔ منتشرشده</p>
        ) : null}
      </header>

      <section className="section" aria-label="فهرست نوشته‌ها">
        {posts.length > 0 ? (
          <div className="posts posts--list">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="empty">هنوز نوشته‌ای منتشر نشده است.</p>
        )}
      </section>
    </>
  )
}
