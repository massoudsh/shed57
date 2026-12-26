import type { Metadata } from 'next'
import Link from 'next/link'
import { HomeGlow } from '@/components/HomeGlow'
import { OrbitalField } from '@/components/OrbitalField'
import { getAllArchitectures } from '@/lib/architectures'
import { charterCategories } from '@/lib/charter'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { formatDate, formatReadingTime } from '@/lib/format'
import { faDigits } from '@/lib/persian'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import { ramaChapterMeta, ramaPhotoLunar, ramaPhotoMycelium } from '@/lib/rama'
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
    charter: `${faDigits(principleCount)} اصل در ${faDigits(charterCategories.length)} حوزه`,
    rhythm: `${faDigits(practices.length)} تکرار روزانه`,
    fekrgah: 'مغزِ نورون‌ها و فکرها'
  }

  const sampleCandidates: Array<HomeSample | null> = [
    concepts[0]
      ? {
          key: 'concepts',
          label: 'مفاهیم',
          href: `/concepts/${concepts[0].slug}`,
          title: concepts[0].title,
          summary: concepts[0].summary,
          date: concepts[0].date
        }
      : null,
    experiences[0]
      ? {
          key: 'experiences',
          label: 'تجربه‌ها',
          href: `/experiences/${experiences[0].slug}`,
          title: experiences[0].title,
          summary: experiences[0].summary,
          date: experiences[0].date,
          extra:
            experiences[0].galleryCount > 0
              ? `${faDigits(experiences[0].galleryCount)} قاب`
              : experiences[0].kind
        }
      : null,
    playbooks[0]
      ? {
          key: 'playbook',
          label: 'دفترچهٔ زندگی',
          href: `/playbook/${playbooks[0].slug}`,
          title: playbooks[0].title,
          summary: playbooks[0].summary,
          date: playbooks[0].date,
          extra: `${faDigits(playbooks[0].stepCount)} ${playbooks[0].stepLabel}`
        }
      : null,
    architectures[0]
      ? {
          key: 'architecture',
          label: 'معماری',
          href: `/architecture/${architectures[0].slug}`,
          title: architectures[0].title,
          summary: architectures[0].summary,
          date: architectures[0].date,
          extra:
            architectures[0].galleryCount > 0
              ? `${faDigits(architectures[0].galleryCount)} تصویر`
              : undefined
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

      <section className="section" aria-labelledby="world-title">
        <SectionHead
          id="world-title"
          kicker="نقشه"
          title="دنیای سوله ۵۷"
          lede={`${faDigits(sections.length)} بخش، هر کدام از یک نیاز واقعی؛ از این‌جا وارد هر گوشه‌اش شو.`}
        />

        <div className="bento">
          {sections.map((section, index) => (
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
              <h3 className="bento__title">{section.label}</h3>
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
      </section>

      <section className="section rama-teaser glass" aria-labelledby="rama-teaser-title">
        <div className="rama-teaser__copy">
          <span className="section__kicker">سرزمین راما</span>
          <h2 id="rama-teaser-title" className="rama-teaser__title">
            یک آیندهٔ شاد، از دلِ «ملاقات با راما»
          </h2>
          <p className="rama-teaser__lede">
            استوانه‌ای چرخان در تاریکی، ذهن‌هایی که با تراشه به هم وصل‌اند، بدن‌هایی که خودشان را
            ترمیم می‌کنند و خانه‌هایی که از پنجره‌شان ماه و مریخ پیداست؛ شش فصل تصویری از آینده‌ای
            که دلم می‌خواهد در آن زندگی کنم.
          </p>

          <ol className="rama-teaser__chapters" aria-label="فصل‌های سرزمین راما">
            {ramaChapterMeta.map((chapter, index) => (
              <li key={chapter.id}>
                <span className="rama-teaser__num" aria-hidden="true">
                  {faDigits(String(index + 1).padStart(2, '0'))}
                </span>
                <span className="rama-teaser__chapter">{chapter.title}</span>
              </li>
            ))}
          </ol>

          <div className="rama-teaser__actions">
            <Link className="btn btn--primary" href="/rama">
              ورود به سرزمین راما
              <span aria-hidden="true">←</span>
            </Link>
          </div>
        </div>

        <div className="rama-teaser__plates">
          <figure className="rama-teaser__plate">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ramaPhotoLunar.src}
              alt={ramaPhotoLunar.alt}
              width={ramaPhotoLunar.width}
              height={ramaPhotoLunar.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>ماه، مریخ و ایستگاه مداری</figcaption>
          </figure>
          <figure className="rama-teaser__plate">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ramaPhotoMycelium.src}
              alt={ramaPhotoMycelium.alt}
              width={ramaPhotoMycelium.width}
              height={ramaPhotoMycelium.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>شبِ قارچ‌های نورانی</figcaption>
          </figure>
        </div>
      </section>

      {samples.length > 0 ? (
        <section className="section" aria-labelledby="samples-title">
          <SectionHead
            id="samples-title"
            kicker="نمونه‌ها"
            title="از هر بخش، یک تازه"
            lede="یک نمونه از مفاهیم، تجربه‌ها، دفترچه و معماری؛ تا ببینی این‌جا چه جور چیزهایی هست."
          />

          <div className="samples">
            {samples.map((sample) => (
              <Link key={sample.key} href={sample.href} className="sample-card glass">
                <span className="sample-card__label">{sample.label}</span>
                <h3 className="sample-card__title">{sample.title}</h3>
                <p className="sample-card__summary">{sample.summary}</p>
                <span className="sample-card__meta">
                  <time dateTime={sample.date.toISOString()}>{formatDate(sample.date)}</time>
                  {sample.extra ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{sample.extra}</span>
                    </>
                  ) : null}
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
          src="/images/portrait.jpg"
          alt="پرترهٔ مسعود شمیرانی"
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
            می‌کشد. اگر تازه آمده‌ای، از نقشهٔ بالا شروع کن یا از «دربارهٔ من» با من آشنا شو.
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
