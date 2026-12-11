import Link from 'next/link'
import { PostCard } from '@/components/PostCard'
import { getAllPosts } from '@/lib/posts'
import { site } from '@/lib/site'

export default function HomePage() {
  const posts = getAllPosts()
  const latest = posts.slice(0, 3)

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__copy">
          <span className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            کارگاه شخصیِ فکر، تصویر و صدا
          </span>

          <h1 id="hero-title" className="hero__title">
            <span>{site.title}</span>
          </h1>

          <p className="hero__lede">{site.description}</p>

          <div className="hero__actions">
            <Link className="btn btn--primary" href="/blog">
              خواندن نوشته‌ها
            </Link>
            <Link className="btn btn--glass" href="/about">
              درباره من
            </Link>
          </div>
        </div>

        <div className="stage" aria-hidden="true">
          <span className="stage__glow" />
          <div className="tile tile--back">
            <span className="tile__label">آرشیو</span>
            <span className="tile__line" />
            <span className="tile__line tile__line--short" />
          </div>
          <div className="tile tile--mid">
            <span className="tile__label">یادداشت تازه</span>
            <span className="tile__line" />
            <span className="tile__line tile__line--short" />
          </div>
          <div className="tile tile--front">
            <span className="tile__orb">۵۷</span>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="latest-title">
        <div className="section__head">
          <h2 id="latest-title" className="section__title">
            آخرین نوشته‌ها
          </h2>
          {posts.length > latest.length ? (
            <Link className="section__more" href="/blog">
              همهٔ نوشته‌ها ←
            </Link>
          ) : null}
        </div>

        {latest.length > 0 ? (
          <div className="posts">
            {latest.map((post) => (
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
