import type { Metadata } from 'next'
import Link from 'next/link'
import { PostCard } from '@/components/PostCard'
import { getAllArchitectures } from '@/lib/architectures'
import { charterCategories } from '@/lib/charter'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { faDigits } from '@/lib/persian'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import { practices } from '@/lib/rhythm'
import { sections } from '@/lib/sections'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: '/',
  absoluteTitle: true
})

export default function HomePage() {
  const posts = getAllPosts()
  const latest = posts.slice(0, 3)
  const experiences = getAllExperiences()
  const concepts = getAllConcepts()
  const playbooks = getAllPlaybooks()
  const architectures = getAllArchitectures()
  const principleCount = charterCategories.reduce(
    (total, category) => total + category.principles.length,
    0
  )

  const [heroWord, heroNumber] = site.title.split(' ')

  const stats = [
    { value: posts.length, label: 'نوشته' },
    { value: experiences.length, label: 'تجربه' },
    { value: concepts.length, label: 'مفهوم' },
    { value: playbooks.length, label: 'پلی‌بوک' },
    { value: architectures.length, label: 'معماری' }
  ]

  const sectionMeta: Record<string, string> = {
    blog: `${faDigits(posts.length)} نوشته`,
    experiences: `${faDigits(experiences.length)} تجربه`,
    concepts: `${faDigits(concepts.length)} مفهوم`,
    playbook: `${faDigits(playbooks.length)} پلی‌بوک`,
    architecture: `${faDigits(architectures.length)} معماری`,
    charter: `${faDigits(principleCount)} اصل در ${faDigits(charterCategories.length)} حوزه`,
    rhythm: `${faDigits(practices.length)} تکرار روزانه`
  }

  return (
    <>
      <section className="hero glass" aria-labelledby="hero-title">
        <div className="hero__copy">
          <span className="hero__eyebrow">
            <span className="hero__pulse" aria-hidden="true" />
            کارگاه شخصیِ فکر، تصویر و صدا
          </span>

          <h1 id="hero-title" className="hero__title">
            <span>{heroWord}</span>
            <span className="hero__num">{heroNumber}</span>
          </h1>

          <p className="hero__lede">{site.description}</p>

          <div className="hero__actions">
            <Link className="btn btn--primary" href="/blog">
              خواندن نوشته‌ها
              <span aria-hidden="true">←</span>
            </Link>
            <Link className="btn btn--glass" href="/about">
              دربارهٔ من
            </Link>
          </div>

          <dl className="hero__stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <dt>{stat.label}</dt>
                <dd>{faDigits(stat.value)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="stage" aria-hidden="true">
          <span className="stage__halo" />
          <span className="stage__ring stage__ring--a" />
          <span className="stage__ring stage__ring--b" />
          <div className="stage__orb">
            <span className="stage__orb-num">{heroNumber}</span>
          </div>
          <span className="stage__chip stage__chip--a">ذهن</span>
          <span className="stage__chip stage__chip--b">سفر</span>
          <span className="stage__chip stage__chip--c">تجربه</span>
        </div>
      </section>

      <section className="section" aria-labelledby="latest-title">
        <div className="section__head">
          <div>
            <span className="section__kicker">تازه‌ها</span>
            <h2 id="latest-title" className="section__title">
              آخرین نوشته‌ها
            </h2>
          </div>
          {posts.length > latest.length ? (
            <Link className="section__more" href="/blog">
              همهٔ نوشته‌ها
              <span aria-hidden="true">←</span>
            </Link>
          ) : null}
        </div>

        {latest.length > 0 ? (
          <div className="posts posts--feature">
            {latest.map((post, index) => (
              <PostCard key={post.slug} post={post} featured={index === 0} />
            ))}
          </div>
        ) : (
          <p className="empty">هنوز نوشته‌ای منتشر نشده است.</p>
        )}
      </section>

      <section className="section" aria-labelledby="sections-title">
        <div className="section__head">
          <div>
            <span className="section__kicker">نقشه</span>
            <h2 id="sections-title" className="section__title">
              از کجا شروع کنم؟
            </h2>
          </div>
          <p className="section__lede">
            {faDigits(sections.length)} بخش، هر کدام از یک نیاز واقعی؛ هر وقت لازم شد یکی‌یکی
            اضافه شده‌اند.
          </p>
        </div>

        <div className="bento">
          {sections.map((section, index) => (
            <Link
              key={section.key}
              href={section.href}
              className="bento__card glass"
              data-tone={section.tone}
            >
              <span className="bento__index" aria-hidden="true">
                {faDigits(index + 1)}
              </span>
              <span className="bento__kicker">{section.kicker}</span>
              <h3 className="bento__title">{section.label}</h3>
              <p className="bento__desc">{section.description}</p>
              <span className="bento__meta">
                {sectionMeta[section.key]}
                <span className="bento__arrow" aria-hidden="true">
                  ←
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
