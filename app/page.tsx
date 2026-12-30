import type { Metadata } from 'next'
import Link from 'next/link'
import { HomeGlow } from '@/components/HomeGlow'
import { OrbitalField } from '@/components/OrbitalField'
import { charterCategories } from '@/lib/charter'
import { formatDate, formatReadingTime } from '@/lib/format'
import { faDigits } from '@/lib/persian'
import { collectPublications, loadPublicationCollections } from '@/lib/publications'
import { searchKindLabels } from '@/lib/search-types'
import { ramaChapterMeta, ramaShowcase } from '@/lib/rama'
import { practices } from '@/lib/rhythm'
import { sectionGroups, sections } from '@/lib/sections'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: '/',
  absoluteTitle: true
})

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

interface HomeSample {
  key: string
  label: string
  href: string
  title: string
  summary: string
  date: Date
  extra?: string
}

function homePlatePath(src: string, width: 480 | 960) {
  return src.replace(/^\/rama\/(.+)\.jpg$/, `/home/$1-${width}.webp`)
}

export default function HomePage() {
  const collections = loadPublicationCollections()
  const { posts, experiences, concepts, playbooks, architectures, observations } = collections
  const latest = collectPublications(collections).filter((item) => item.discovery.latest).slice(0, 5)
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

  const sectionMeta: Record<string, string> = {
    rama: `${faDigits(ramaChapterMeta.length)} فصل تصویری`,
    blog: `${faDigits(posts.length)} نوشته`,
    experiences: `${faDigits(experiences.length)} تجربه`,
    concepts: `${faDigits(concepts.length)} مفهوم`,
    playbook: `${faDigits(playbooks.length)} دفترچه`,
    architecture: `${faDigits(architectures.length)} معماری`,
    observers: `${faDigits(observations.length)} مشاهده`,
    charter: `${faDigits(principleCount)} اصل در ${faDigits(charterCategories.length)} حوزه`,
    rhythm: `${faDigits(practices.length)} تکرار روزانه`,
    fekrgah: 'مغزِ نورون‌ها و فکرها'
  }

  const essay = posts.find(({ slug }) => slug === 'masir')
  const concept = concepts.find(({ slug }) => slug === 'attention')
  const experience = experiences.find(({ slug }) => slug === 'dast-ha')
  const sampleCandidates: Array<HomeSample | null> = [
    essay
      ? {
          key: 'blog',
          label: 'نوشته',
          href: `/blog/${essay.slug}`,
          title: essay.title,
          summary: essay.description,
          date: essay.date,
          extra: formatReadingTime(essay.readingMinutes)
        }
      : null,
    concept
      ? {
          key: 'concepts',
          label: 'مفهوم تعاملی',
          href: `/concepts/${concept.slug}`,
          title: concept.title,
          summary: concept.summary,
          date: concept.date
        }
      : null,
    experience
      ? {
          key: 'experiences',
          label: 'تجربهٔ تصویری',
          href: `/experiences/${experience.slug}`,
          title: experience.title,
          summary: experience.summary,
          date: experience.date,
          extra:
            experience.galleryCount > 0 ? `${faDigits(experience.galleryCount)} قاب` : undefined
        }
      : null
  ]
  const samples = sampleCandidates.filter((sample): sample is HomeSample => sample !== null)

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
            <a className="btn btn--primary" href={samples.length ? '#start' : '#world-title'}>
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

      {samples.length > 0 ? (
        <section id="start" className="section" aria-labelledby="samples-title" tabIndex={-1}>
          <SectionHead
            id="samples-title"
            kicker="سه گزیده"
            title="از اینجا شروع کن"
            lede="یک خواندنی، یک مفهوم برای آزمودن و یک تجربهٔ تصویری؛ هر کدام دری به سوله است."
          />
          <div className="samples">
            {samples.map((sample) => (
              <Link key={sample.key} href={sample.href} className="sample-card glass">
                <span className="sample-card__label">{sample.label}</span>
                <h3 className="sample-card__title">{sample.title}</h3>
                <p className="sample-card__summary">{sample.summary}</p>
                <span className="sample-card__meta">
                  <time dateTime={sample.date.toISOString()}>{formatDate(sample.date)}</time>
                  {sample.extra ? <span> · {sample.extra}</span> : null}
                  <span className="sample-card__go" aria-hidden="true">←</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="world-title">
        <SectionHead
          id="world-title"
          kicker="نقشه"
          title="دنیای سوله ۵۷"
          lede={`${faDigits(sections.length)} بخش، هر کدام از یک نیاز واقعی؛ از این‌جا وارد هر گوشه‌اش شو.`}
        />

        {sectionGroups.map((group) => (
          <div className="home-section-group" key={group.id}>
            <h3 id={group.id} tabIndex={-1}>{group.label}</h3>
            <div className="bento">
              {group.items.map((section, index) => (
                <Link
                  key={section.key}
                  href={section.href}
                  className="bento__card glass"
                  data-tone={section.tone}
                >
                  <span className="bento__top">
                    <span className="bento__index" aria-hidden="true">
                      {faDigits(index + 1)}
                    </span>
                    <span className="bento__kicker">{section.kicker}</span>
                  </span>
                  <h4 className="bento__title">{section.label}</h4>
                  <p className="bento__desc">{section.description}</p>
                  <span className="bento__foot">
                    <span className="bento__meta">{sectionMeta[section.key]}</span>
                    <span className="bento__arrow" aria-hidden="true">
                      ←
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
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
          {ramaShowcase.map((plate) => (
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

      <section className="section" aria-labelledby="latest-title">
        <SectionHead
          id="latest-title"
          kicker="تازه‌ها"
          title="تازه‌های سوله"
          lede="آخرین آثار تاریخ‌دار از همهٔ مجموعه‌ها، به ترتیب انتشار."
        />

        {latest.length > 0 ? (
          <div className="home-list">
            {latest.map((item, index) => (
              <Link key={item.href} href={item.href} className="home-row glass">
                <span className="home-row__index" aria-hidden="true">
                  {faDigits(index + 1)}
                </span>
                <div className="home-row__body">
                  <div className="home-row__top">
                    <time className="home-row__date" dateTime={item.date.toISOString()}>
                      {formatDate(item.date)}
                    </time>
                    <span className="home-row__time">
                      {searchKindLabels[item.kind]}
                    </span>
                  </div>
                  <h3 className="home-row__title">{item.title}</h3>
                  {item.summary ? <p className="home-row__desc">{item.summary}</p> : null}
                </div>
                <span className="home-row__go" aria-hidden="true">
                  ←
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="empty">هنوز اثری منتشر نشده است.</p>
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
        </div>
      </section>
    </div>
  )
}
