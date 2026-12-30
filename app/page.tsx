import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { HomeGlow } from '@/components/HomeGlow'
import { OrbitalField } from '@/components/OrbitalField'
import { charterCategories } from '@/lib/charter'
import { CHESS_LESSON_COUNT } from '@/lib/chess'
import { formatDate, formatReadingTime } from '@/lib/format'
import { faDigits } from '@/lib/persian'
import {
  collectPublications,
  loadPublicationCollections,
  type Publication
} from '@/lib/publications'
import { ramaChapterMeta, ramaShowcase } from '@/lib/rama'
import { practices } from '@/lib/rhythm'
import { sections, type SiteSection } from '@/lib/sections'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: '/',
  absoluteTitle: true
})

/** Order of the world-map tiles; every section gets its own widget. */
const worldOrder: SiteSection['key'][] = [
  'concepts',
  'observers',
  'architecture',
  'rama',
  'fekrgah',
  'experiences',
  'blog',
  'playbook',
  'rhythm',
  'charter'
]

interface SectionHeadProps {
  id: string
  kicker: string
  title: string
  lede?: string
  href?: string
  linkLabel?: string
}

function SectionHead({ id, kicker, title, lede, href, linkLabel }: SectionHeadProps) {
  return (
    <div className="section__head">
      <div>
        <span className="section__kicker">{kicker}</span>
        <h2 id={id} className="section__title">
          {title}
        </h2>
      </div>
      {href && linkLabel ? (
        <Link className="section__more" href={href}>
          {linkLabel}
          <span aria-hidden="true">←</span>
        </Link>
      ) : lede ? (
        <p className="section__lede">{lede}</p>
      ) : null}
    </div>
  )
}

function sectionOf(key: SiteSection['key']): SiteSection {
  const found = sections.find((section) => section.key === key)
  if (!found) throw new Error(`Missing section registry entry: ${key}`)
  return found
}

function newest<T extends { date: Date }>(items: T[]): T[] {
  return [...items].sort((a, b) => b.date.getTime() - a.date.getTime())
}

function homePlatePath(src: string, width: 480 | 960) {
  return src.replace(/^\/rama\/(.+)\.jpg$/, `/home/$1-${width}.webp`)
}

interface WorldTileProps {
  section: SiteSection
  moreLabel: string
  children: ReactNode
}

function WorldTile({ section, moreLabel, children }: WorldTileProps) {
  return (
    <article className={`world-tile world-tile--${section.key} glass`} data-tone={section.tone}>
      <header className="world-tile__head">
        <span className="world-tile__kicker">{section.kicker}</span>
        <h3 className="world-tile__title">{section.label}</h3>
        <p className="world-tile__desc">{section.description}</p>
      </header>
      {children}
      <Link className="world-tile__more" href={section.href}>
        {moreLabel}
        <span aria-hidden="true">←</span>
      </Link>
    </article>
  )
}

export default function HomePage() {
  const collections = loadPublicationCollections()
  const { posts, experiences, concepts, playbooks, architectures, observations } = collections
  const publications = collectPublications(collections)
  const principleCount = charterCategories.reduce(
    (total, category) => total + category.principles.length,
    0
  )

  const stats = [
    { value: posts.length, label: 'نوشته' },
    { value: experiences.length, label: 'تجربه' },
    { value: concepts.length, label: 'مفهوم' },
    { value: playbooks.length, label: 'دفترچه' },
    { value: architectures.length, label: 'معماری' }
  ]

  const newestConcepts = newest(concepts)
  const featuredConcept =
    newestConcepts.find((concept) => concept.cover && !concept.cover.endsWith('.svg')) ??
    newestConcepts.find((concept) => concept.cover)
  const experiencePicks = newest(experiences)
    .filter((entry) => entry.cover)
    .slice(0, 3)
  const playbookPicks = newest(playbooks)
    .filter((entry) => entry.image)
    .slice(0, 3)
  const architecturePicks = newest(architectures)
    .filter((entry) => entry.image)
    .slice(0, 3)
  const observation = newest(observations).find((entry) => entry.quote)
  const latest = posts.slice(0, 3)

  const ramaFeature = ramaShowcase.find((plate) => plate.feature) ?? ramaShowcase[0]
  const ramaSides = ramaShowcase.filter((plate) => plate !== ramaFeature).slice(0, 2)
  const ramaPlates = ramaFeature ? [ramaFeature, ...ramaSides] : ramaSides

  const sampleKinds = ['post', 'experience', 'concept', 'architecture'] as const
  const samples = sampleKinds
    .map((kind) => publications.find((item) => item.kind === kind))
    .filter((item): item is Publication => item !== undefined)

  const worldTiles: Record<SiteSection['key'], ReactNode> = {
    concepts: (
      <WorldTile key="concepts" section={sectionOf('concepts')} moreLabel="همهٔ مفاهیم">
        {featuredConcept ? (
          <Link className="w-concept" href={`/concepts/${featuredConcept.slug}`}>
            <span className="w-concept__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredConcept.cover}
                alt={featuredConcept.coverAlt ?? featuredConcept.title}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="w-concept__body">
              <span className="w-concept__kicker">مفهوم تازه</span>
              <strong className="w-concept__title">{featuredConcept.title}</strong>
              <span className="w-concept__hook">
                {featuredConcept.hook ?? featuredConcept.summary}
              </span>
              {featuredConcept.storyCount > 0 ? (
                <span className="w-concept__meta">
                  {faDigits(featuredConcept.storyCount)} پردهٔ داستان
                </span>
              ) : null}
            </span>
          </Link>
        ) : null}
      </WorldTile>
    ),
    observers: (
      <WorldTile key="observers" section={sectionOf('observers')} moreLabel="دفترچهٔ ناظر">
        {observation ? (
          <blockquote className="w-quote">
            <p className="w-quote__text">«{observation.quote ?? observation.summary}»</p>
            <footer className="w-quote__by">
              <span className="w-quote__name">{observation.observer}</span>
              {observation.system ? (
                <span className="w-quote__system">{observation.system}</span>
              ) : null}
            </footer>
          </blockquote>
        ) : null}
      </WorldTile>
    ),
    architecture: (
      <WorldTile key="architecture" section={sectionOf('architecture')} moreLabel="همهٔ معماری‌ها">
        <div className="w-arch">
          {architecturePicks.map((entry) => (
            <Link
              key={entry.slug}
              href={`/architecture/${entry.slug}`}
              className="w-arch__card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.image}
                alt={entry.imageAlt ?? entry.title}
                loading="lazy"
                decoding="async"
              />
              <span className="w-arch__caption">{entry.title}</span>
            </Link>
          ))}
        </div>
      </WorldTile>
    ),
    rama: (
      <WorldTile key="rama" section={sectionOf('rama')} moreLabel="ورود به سرزمین راما">
        <div className="w-rama">
          {ramaPlates.map((plate, index) => (
            <Link
              key={plate.src}
              href="/rama"
              className={
                index === 0 ? 'w-rama__plate w-rama__plate--main' : 'w-rama__plate'
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={homePlatePath(plate.src, 480)}
                srcSet={`${homePlatePath(plate.src, 480)} 480w, ${homePlatePath(plate.src, 960)} 960w`}
                sizes={
                  index === 0
                    ? '(max-width: 640px) calc(100vw - 76px), (max-width: 1040px) calc(100vw - 76px), 560px'
                    : '(max-width: 640px) calc(50vw - 46px), (max-width: 1040px) calc(50vw - 46px), 260px'
                }
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                loading="lazy"
                decoding="async"
              />
            </Link>
          ))}
        </div>
        <p className="w-rama__meta">
          <span>{faDigits(ramaChapterMeta.length)} فصل تصویری</span>
          <span aria-hidden="true">·</span>
          <Link href="/rama#chess">{faDigits(CHESS_LESSON_COUNT)} درس شطرنج</Link>
        </p>
      </WorldTile>
    ),
    fekrgah: (
      <WorldTile key="fekrgah" section={sectionOf('fekrgah')} moreLabel="ورود به فکرگاه">
        <div className="w-neuron" aria-hidden="true">
          <svg viewBox="0 0 240 110" focusable="false">
            <path d="M24 86 L74 56 L136 74 L206 30" />
            <path d="M74 56 L112 22 L136 74" />
            <path d="M52 30 L74 56" />
            <path d="M136 74 L182 92" />
            <circle cx="24" cy="86" r="5" />
            <circle cx="74" cy="56" r="6" />
            <circle cx="136" cy="74" r="6" />
            <circle cx="206" cy="30" r="5" />
            <circle cx="112" cy="22" r="4" />
            <circle cx="52" cy="30" r="4" />
            <circle cx="182" cy="92" r="4" />
          </svg>
        </div>
        <p className="w-note">
          فکرت را می‌گذاری، هم‌فکرها از زاویه‌های تازه نگاهش می‌کنند و حلقه جلو می‌رود.
        </p>
      </WorldTile>
    ),
    experiences: (
      <WorldTile key="experiences" section={sectionOf('experiences')} moreLabel="همهٔ تجربه‌ها">
        <div className="w-exp">
          {experiencePicks.map((entry) => (
            <Link
              key={entry.slug}
              href={`/experiences/${entry.slug}`}
              className="w-exp__card"
            >
              <span className="w-exp__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={entry.cover}
                  alt={entry.coverAlt ?? entry.title}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="w-exp__body">
                <span className="w-exp__title">{entry.title}</span>
                {entry.galleryCount > 0 ? (
                  <span className="w-exp__count">{faDigits(entry.galleryCount)} قاب</span>
                ) : null}
              </span>
            </Link>
          ))}
        </div>
      </WorldTile>
    ),
    blog: (
      <WorldTile key="blog" section={sectionOf('blog')} moreLabel="همهٔ نوشته‌ها">
        {latest.length > 0 ? (
          <ul className="w-posts">
            {latest.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="w-posts__row">
                  <span className="w-posts__title">{post.title}</span>
                  <span className="w-posts__meta">
                    <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{formatReadingTime(post.readingMinutes)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="w-note">هنوز نوشته‌ای منتشر نشده است.</p>
        )}
      </WorldTile>
    ),
    playbook: (
      <WorldTile key="playbook" section={sectionOf('playbook')} moreLabel="همهٔ دفترچه‌ها">
        <div className="w-shelf">
          {playbookPicks.map((entry) => (
            <Link key={entry.slug} href={`/playbook/${entry.slug}`} className="w-shelf__card">
              <span className="w-shelf__cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={entry.image}
                  alt={entry.imageAlt ?? entry.title}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="w-shelf__title">{entry.title}</span>
              <span className="w-shelf__meta">
                {entry.stepCount > 0
                  ? `${faDigits(entry.stepCount)} ${entry.stepLabel}`
                  : entry.category}
                {entry.duration ? ` · ${entry.duration}` : ''}
              </span>
            </Link>
          ))}
        </div>
      </WorldTile>
    ),
    rhythm: (
      <WorldTile key="rhythm" section={sectionOf('rhythm')} moreLabel="دیدن ریتم روز">
        <ol className="w-rhythm">
          {practices.map((practice) => (
            <li key={practice.key} className="w-rhythm__row">
              <span className="w-rhythm__title">{practice.title}</span>
              <span className="w-rhythm__window" dir="ltr">
                {practice.window}
              </span>
            </li>
          ))}
        </ol>
      </WorldTile>
    ),
    charter: (
      <WorldTile key="charter" section={sectionOf('charter')} moreLabel="خواندن مرام‌نامه">
        <ul className="w-charter">
          {charterCategories.map((category) => (
            <li key={category.id} data-tone={category.tone}>
              <span className="w-charter__emoji" aria-hidden="true">
                {category.emoji}
              </span>
              <span className="w-charter__label">{category.label}</span>
              <span className="w-charter__count">
                {faDigits(category.principles.length)} اصل
              </span>
            </li>
          ))}
        </ul>
      </WorldTile>
    )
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

          <h1 id="hero-title" className="mystic-hero__title" aria-label="سوله ۵۷">
            <span className="mystic-hero__word">سوله</span>{' '}
            <span className="mystic-hero__num">۵۷</span>
          </h1>

          <p className="mystic-hero__lede">
            کارگاه شخصیِ مسعود شمیرانی؛ اینجا دربارهٔ ذهن و زندگی روزمره می‌نویسم، تجربه‌ها را
            ثبت می‌کنم و دنیاهای تصویری و ابزارهای کوچک می‌سازم.
          </p>

          <div className="mystic-hero__actions">
            <a className="btn btn--primary" href="#world-title">
              از اینجا شروع کن
              <span aria-hidden="true">←</span>
            </a>
            <Link className="btn btn--glass" href="/rama">
              کشف سرزمین راما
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

      <section className="section" aria-labelledby="world-title">
        <SectionHead
          id="world-title"
          kicker="نقشه"
          title="دنیای سوله ۵۷"
          lede={`${faDigits(sections.length)} بخش، هر کدام از یک نیاز واقعی و با شکلِ خودش؛ از این‌جا وارد هر گوشه‌اش شو.`}
        />

        <div className="world-grid">{worldOrder.map((key) => worldTiles[key])}</div>
      </section>

      <section className="section rama-teaser glass" aria-labelledby="rama-teaser-title">
        <div className="rama-teaser__copy">
          <span className="section__kicker">سرزمین راما</span>
          <h2 id="rama-teaser-title" className="rama-teaser__title">
            یک آیندهٔ شاد، از دلِ «ملاقات با راما»
          </h2>
          <p className="rama-teaser__lede">
            استوانه‌ای چرخان در تاریکی، ذهن‌هایی که با تراشه به هم وصل‌اند، بدن‌هایی که خودشان را
            ترمیم می‌کنند، غولی خزه‌پوش که کنار کودک و ربات در دشت قدم می‌زند و خیابانی که گربه‌های
            پولدار با کت‌وشلوار مشکی از لیموزینشان پیاده می‌شوند؛ هفت فصل تصویری از آینده‌ای که دلم
            می‌خواهد در آن زندگی کنم.
          </p>

          <div className="rama-teaser__actions">
            <Link className="btn btn--primary" href="/rama">
              ورود به سرزمین راما
              <span aria-hidden="true">←</span>
            </Link>
          </div>
        </div>

        <div className="rama-teaser__plates">
          {ramaShowcase.slice(0, 6).map((plate) => (
            <figure
              key={plate.src}
              className={
                plate.feature
                  ? 'rama-teaser__plate rama-teaser__plate--feature'
                  : 'rama-teaser__plate'
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={homePlatePath(plate.src, 480)}
                srcSet={`${homePlatePath(plate.src, 480)} 480w, ${homePlatePath(plate.src, 960)} 960w`}
                sizes={`(max-width: 640px) calc(100vw - 76px), (max-width: 1040px) calc(50vw - 50px), ${plate.feature ? '680px' : '340px'}`}
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      {samples.length > 0 ? (
        <section id="start" className="section" aria-labelledby="samples-title" tabIndex={-1}>
          <SectionHead
            id="samples-title"
            kicker="گزیده‌ها"
            title="از هر بخش، یک تازه"
            lede="یک خواندنی، یک تجربهٔ تصویری، یک مفهوم برای آزمودن و یک معماری برای دیدن؛ هر کدام دری به سوله است."
          />
          <div className="samples">
            {samples.map((sample) => (
              <Link key={sample.href} href={sample.href} className="sample-card glass">
                <span className="sample-card__label">
                  {sample.kind === 'post'
                    ? 'نوشته'
                    : sample.kind === 'experience'
                      ? 'تجربهٔ تصویری'
                      : sample.kind === 'concept'
                        ? 'مفهوم تعاملی'
                        : 'معماری'}
                </span>
                <h3 className="sample-card__title">{sample.title}</h3>
                <p className="sample-card__summary">{sample.summary}</p>
                <span className="sample-card__meta">
                  <time dateTime={sample.date.toISOString()}>{formatDate(sample.date)}</time>
                  <span className="sample-card__go" aria-hidden="true">
                    ←
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="latest-title">
        <SectionHead
          id="latest-title"
          kicker="تازه‌ها"
          title="آخرین نوشته‌ها"
          href={posts.length > latest.length ? '/blog' : undefined}
          linkLabel="همهٔ نوشته‌ها"
        />

        {latest.length > 0 ? (
          <div className="home-list">
            {latest.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="home-row glass">
                <span className="home-row__index" aria-hidden="true">
                  {faDigits(index + 1)}
                </span>
                <div className="home-row__body">
                  <div className="home-row__top">
                    <time className="home-row__date" dateTime={post.date.toISOString()}>
                      {formatDate(post.date)}
                    </time>
                    <span className="home-row__time">
                      {formatReadingTime(post.readingMinutes)}
                    </span>
                  </div>
                  <h3 className="home-row__title">{post.title}</h3>
                  {post.description ? <p className="home-row__desc">{post.description}</p> : null}
                </div>
                <span className="home-row__go" aria-hidden="true">
                  ←
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="empty">هنوز نوشته‌ای منتشر نشده است.</p>
        )}
      </section>

      <section className="section" aria-labelledby="duo-title">
        <SectionHead
          id="duo-title"
          kicker="زیرِ پوست"
          title="مرام‌نامه و ریتم روز"
          lede="دو ستونی که پشتِ همه‌چیز ایستاده‌اند: چارچوبِ رابطه، و شکلِ روزهایی که با آن زندگی می‌کنم."
        />

        <div className="duo">
          <article className="duo__card glass">
            <span className="duo__label">مرام‌نامه</span>
            <h3 className="duo__title">
              {faDigits(principleCount)} اصل در {faDigits(charterCategories.length)} حوزه
            </h3>
            <ul className="duo__list">
              {charterCategories.map((category) => (
                <li key={category.id}>
                  <span className="duo__item">{category.label}</span>
                  <span className="duo__hint">{faDigits(category.principles.length)} اصل</span>
                </li>
              ))}
            </ul>
            <Link className="duo__link" href="/playbook/charter">
              خواندن مرام‌نامه
              <span aria-hidden="true">←</span>
            </Link>
          </article>

          <article className="duo__card glass">
            <span className="duo__label">ریتم روز</span>
            <h3 className="duo__title">از پنج صبح تا ده شب</h3>
            <ul className="duo__list">
              {practices.map((practice) => (
                <li key={practice.key}>
                  <span className="duo__item">{practice.title}</span>
                  <span className="duo__hint" dir="ltr">
                    {practice.window}
                  </span>
                </li>
              ))}
            </ul>
            <Link className="duo__link" href="/rhythm">
              دیدن ریتم روز
              <span aria-hidden="true">←</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="section home-outro glass" aria-labelledby="outro-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="home-outro__portrait"
          src="/home/portrait-192.webp"
          alt="پرترهٔ مسعود شمیرانی"
          width={192}
          height={192}
          loading="lazy"
          decoding="async"
        />
        <div className="home-outro__copy">
          <span className="section__kicker">دربارهٔ من</span>
          <h2 id="outro-title" className="home-outro__title">
            {site.author}
          </h2>
          <p className="home-outro__text">
            این‌جا کارگاهِ شخصیِ فکر، تصویر و صداست؛ هر چه از دلِ تجربه بیرون آمده، همین‌جا نفس
            می‌کشد. اگر تازه آمده‌ای، یکی از گزیده‌های بالا را بخوان یا از «دربارهٔ من» با من آشنا شو.
          </p>
        </div>
        <div className="home-outro__actions">
          <Link className="btn btn--glass" href="/about">
            دربارهٔ من
          </Link>
          <Link className="btn btn--glass" href="/search">
            جست‌وجو
          </Link>
        </div>
      </section>
    </div>
  )
}
