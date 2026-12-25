import type { Metadata } from 'next'
import Link from 'next/link'
import { PostCard } from '@/components/PostCard'
import { RamaCylinderArt, RamaHeroStage } from '@/components/RamaArt'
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

const heroTags = [
  'قارچ‌های نورانی',
  'نورالینک',
  'بیولوژی مصنوعی',
  'هم‌نشینی با ربات‌ها',
  'ماه و مریخ'
]

const ramaPillars = [
  { label: 'چرخان ۵۰ کیلومتری', href: '/rama#cylinder' },
  { label: 'ذهنِ متصل', href: '/rama#neural' },
  { label: 'بدنِ ساختنی', href: '/rama#bio' },
  { label: 'ربات‌ها', href: '/rama#robots' },
  { label: 'ماه، مریخ، ایستگاه', href: '/rama#space' }
]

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
    <>
      <section className="hero hero--rama glass" aria-labelledby="hero-title">
        <div className="hero__copy">
          <span className="hero__eyebrow">
            <span className="hero__pulse" aria-hidden="true" />
            کارگاه شخصیِ فکر، تصویر و صدا · سرزمین راما
          </span>

          <h1 id="hero-title" className="hero__title hero__title--rama">
            <span className="hero__title-main">
              {heroWord} <span className="hero__num">{heroNumber}</span>
            </span>
            <span className="hero__title-grad">سرزمین راما</span>
          </h1>

          <ul className="hero__chips" aria-label="تصویرهای این سرزمین">
            {heroTags.map((tag) => (
              <li key={tag} className="hero__chip">
                {tag}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <Link className="btn btn--primary" href="/rama">
              ورود به سرزمین راما
              <span aria-hidden="true">←</span>
            </Link>
            <Link className="btn btn--glass" href="/blog">
              خواندن نوشته‌ها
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

        <div className="stage stage--rama" aria-hidden="true">
          <span className="stage__halo" />
          <RamaHeroStage />
          <span className="stage__chip stage__chip--a">چرخان ۵۰ کیلومتری</span>
          <span className="stage__chip stage__chip--b">نورالینک</span>
          <span className="stage__chip stage__chip--c">ماه و مریخ</span>
        </div>
      </section>

      <section className="rama-band glass" aria-labelledby="rama-band-title">
        <div className="rama-band__art">
          <RamaCylinderArt />
          <figure className="rama-band__snap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/rama/lunar-life.jpg"
              alt="آدم‌ها و ربات‌های خندان روی ماه؛ زمین در آسمان، مستعمرهٔ مریخ و ایستگاه مداری"
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span aria-hidden="true">◐</span>
              ماه، مریخ، ایستگاه
            </figcaption>
          </figure>
        </div>
        <div className="rama-band__copy">
          <span className="section__kicker">از دلِ کتابِ ملاقات با راما</span>
          <h2 id="rama-band-title" className="rama-band__title">
            آینده‌ای که در آن همه‌مان از ابزارهای ذهن و بدن سر در می‌آوریم
          </h2>
          <p className="rama-band__text">
            یک استوانهٔ چرخان در دلِ تاریکی، جنگلی از قارچ‌های نورانی درونش، و آدم‌هایی که با
            نورالینک فکر می‌کنند، با عضلاتِ ساختنی راه می‌روند، کنار ربات‌ها می‌خندند و از پنجره
            خانه‌شان ماه و مریخ را می‌بینند. این تصویرِ آینده‌ای است که دلم می‌خواهد در آن زندگی کنم —
            جایی که شادی، فناوری و لطافتِ قارچ‌ها با هم نفس می‌کشند.
          </p>
          <ul className="rama-band__tags">
            {ramaPillars.map((pillar) => (
              <li key={pillar.href}>
                <a href={pillar.href}>{pillar.label}</a>
              </li>
            ))}
          </ul>
          <Link className="btn btn--primary" href="/rama">
            قدم زدن در سرزمین راما
            <span aria-hidden="true">←</span>
          </Link>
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
