import type { Metadata } from 'next'
import { PostCard } from '@/components/PostCard'
import { getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'نوشته‌ها',
  description: 'همهٔ یادداشت‌ها و روایت‌های سوله ۵۷.'
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">نوشته‌ها</h1>
        <p className="page-head__lede">
          یادداشت‌های ذهنی، سفرها و روایت‌های کوتاه؛ هرچه از دل تجربه بیرون آمده است.
        </p>
      </header>

      <section className="section" aria-label="فهرست نوشته‌ها">
        {posts.length > 0 ? (
          <div className="posts">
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
