import type { Metadata } from 'next'
import Link from 'next/link'
import { VisitCard } from '@/components/VisitCard'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'دربارهٔ من',
  description: `${site.author}، نویسندهٔ ${site.title}؛ یادداشت‌هایی دربارهٔ ذهن، سفر و تجربه‌های زیسته.`,
  path: '/about'
})

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-page__backdrop" aria-hidden="true" />
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__scene">
          <figure className="about-portrait">
            <span className="about-portrait__aura" aria-hidden="true" />
            <figure className="about-hero__portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/portrait.jpg"
                alt={`پرترهٔ ${site.author}`}
                width={1024}
                height={1024}
              />
            </figure>
            <span className="about-portrait__ring" aria-hidden="true" />
            <figcaption className="about-portrait__caption">{site.author}</figcaption>
          </figure>
        </div>

        <div className="about-hero__copy">
          <span className="eyebrow">دربارهٔ من</span>
          <h1 id="about-title" className="page-head__title">
            آنچه می‌بینم،
            <br />
            می‌نویسم.
          </h1>
          <p className="page-head__lede">
            <strong>اسمم مسعود است.</strong> سال‌هاست که نوشتن برایم راهی است برای فهمیدن، نه
            گزارش دادن. هر چیزی که اینجا می‌خوانی اول از یک سؤال شروع شده و بعد به یک یادداشت
            رسیده؛ نه برعکس.
          </p>
          <div className="about-hero__actions">
            <Link className="btn btn--primary" href="/blog">
              خواندن نوشته‌ها
            </Link>
            <Link className="btn btn--glass" href="/experiences">
              تجربه‌ها
            </Link>
          </div>
        </div>
      </section>

      <section className="about-panel glass" aria-labelledby="about-body">
        <h2 id="about-body" className="about-panel__title">
          اینجا چه چیزی پیدا می‌کنی
        </h2>

        <div className="prose">
          <p>
            سولهٔ ۵۷ یک وبلاگ نیست که با یک موضوع شروع شده باشد؛{' '}
            <strong>یک کارگاه است</strong>. جایی که مشاهدات خام وارد می‌شوند و بعد از چند دور
            نوشتن و بازنویسی به چیزی تبدیل می‌شوند که ارزش ماندن داشته باشد. بعضی از آن‌ها
            نوشته می‌شوند، بعضی عکس، بعضی صدا و بعضی هرگز منتشر نمی‌شوند.
          </p>
          <p>
            بیشتر آنچه برایم مهم است در <strong>مرز میان سه چیز</strong> می‌گذرد: ذهن و چگونگی
            کارش، بدن به‌عنوان چیزی که آن ذهن را حمل می‌کند و سفر به‌عنوان شکلی از دیدن که در
            خانه ممکن نیست. اگر بخواهم صادق باشم، هیچ‌کدام از این سه به‌تنهایی برایم جذاب
            نیست؛ جایی جذاب می‌شود که به هم می‌رسند.
          </p>
          <p>
            این نسخه از سایت <strong>نسخهٔ ساده‌شده</strong> است. بخش‌هایش یکی‌یکی اضافه
            شده‌اند و هر کدام از یک نیاز واقعی آمده، نه از یک الگوی طراحی. وقتی چیزی اینجا
            نماند، معمولاً بعد از مدتی معلوم می‌شود که فقط شلوغی بوده.
          </p>
        </div>

        <ul className="about-facts">
          <li>
            <span className="about-facts__label">می‌نویسم دربارهٔ</span>
            <span>ذهن، بدن، سفر و چیزهایی که بینشان جمع می‌شود</span>
          </li>
          <li>
            <span className="about-facts__label">اینجا پیدا می‌کنی</span>
            <span>نوشته‌ها، تجربه‌ها، مفاهیم، مرام‌نامه، ریتم روز، دفترچه و معماری</span>
          </li>
          <li>
            <span className="about-facts__label">روش کار</span>
            <span>کمتر، اما دقیق‌تر؛ هر بخش وقتی اضافه می‌شود که واقعاً لازم باشد</span>
          </li>
        </ul>
      </section>

      <VisitCard />

      <section className="about-panel glass" aria-labelledby="about-contact">
        <h2 id="about-contact" className="about-panel__title">
          در تماس باشیم
        </h2>
        <p className="about-panel__lede">
          اگر چیزی که اینجا نوشته شده به تو نزدیک بود یا چیزی در دلت پرسشی برانگیخت، خوشحال
          می‌شوم بشنوم. <strong>بازخورد صادقانه</strong> بهترین سوختی است که این کارگاه دارد.
        </p>
        <ul className="about-list">
          {site.social.map((item) => (
            <li key={item.href}>
              <span aria-hidden>↗</span>
              <a href={item.href} target="_blank" rel="noreferrer noopener">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
