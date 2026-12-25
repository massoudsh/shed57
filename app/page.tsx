import type { Metadata } from 'next'
import Link from 'next/link'
import { HomeGlow } from '@/components/HomeGlow'
import { OrbitalField } from '@/components/OrbitalField'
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

  const stats = [
    { value: posts.length, label: 'نوشته' },
    { value: experiences.length, label: 'تجربه' },
    { value: concepts.length, label: 'مفهوم' },
    { value: playbooks.length, label: 'پلی‌بوک' },
    { value: architectures.length, label: 'معماری' }
  ]

  const sectionMeta: Record<string, string> = {
    rama: 'شش فصل تصویری',
    blog: `${faDigits(posts.length)} نوشته`,
    experiences: `${faDigits(experiences.length)} تجربه`,
    concepts: `${faDigits(concepts.length)} مفهوم`,
    playbook: `${faDigits(playbooks.length)} پلی‌بوک`,
    architecture: `${faDigits(architectures.length)} معماری`,
    charter: `${faDigits(principleCount)} اصل در ${faDigits(charterCategories.length)} حوزه`,
    rhythm: `${faDigits(practices.length)} تکرار روزانه`
  }

  return (
    <div className="home-mystic">
      <HomeGlow />

      <section className="mystic-hero glass" aria-labelledby="hero-title">
        <div className="mystic-hero__aura" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="mystic-hero__copy">
          <p className="mystic-hero__kicker">
            <span className="mystic-hero__spark" aria-hidden="true" />
            کارگاهِ شخصیِ فکر، تصویر و صدا
          </p>

          <h1 id="hero-title" className="mystic-hero__title" aria-label="سور پنجاه و هفت">
            <span className="mystic-hero__word">سور</span>{' '}
            <span className="mystic-hero__num">پنجاه و هفت</span>
          </h1>

          <p className="mystic-hero__lede">
            جایی میانِ نور و سکوت، برای نوشتن، ساختن و تماشای ستاره‌ها؛ هر چه از دلِ تجربه بیرون
            آمده، این‌جا نفس می‌کشد.
          </p>

          <div className="mystic-hero__actions">
            <Link className="btn btn--primary" href="/rama">
              ورود به راما
              <span aria-hidden="true">←</span>
            </Link>
            <Link className="btn btn--glass" href="/blog">
              خواندن نوشته‌ها
            </Link>
          </div>

          <dl className="mystic-hero__stats" aria-label="شمارِ محتوا">
            {stats.map((stat) => (
              <div key={stat.label} className="mystic-hero__stat">
                <dt>{stat.label}</dt>
                <dd>{faDigits(stat.value)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mystic-hero__stage">
          <OrbitalField />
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
    </div>
  )
}
