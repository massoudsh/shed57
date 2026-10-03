import type { Metadata } from 'next'
import { Button } from '@/components/Button'
import { SiteShell } from '@/components/SiteShell'

export const metadata: Metadata = {
  title: 'من کیستم؟',
  description: 'درباره مسعود شمیرانی و سوله ۵۷'
}

const heroSrc = '/images/about/who-am-i-rainbow-mountains.jpg'

export default function AboutPage() {
  return (
    <SiteShell lang="fa">
      <section
        dir="rtl"
        className="about-face-hero about-face-hero--landscape trippy-liquid"
        style={{ ['--about-face' as string]: `url('${heroSrc}')` }}
        aria-label="کوهستان رنگین‌کمانی در پس‌زمینه صفحه من کیستم"
      >
        <div className="about-face-hero__overlay" aria-hidden />
        <div className="about-face-hero__content space-y-4">
          <p className="home-eyebrow about-face-hero__eyebrow">من کیستم؟</p>
          <h2 className="about-face-hero__title">سلام — من مسعودم</h2>
          <p>
            سوله ۵۷ انتهای دنیاست؛ جایی که بهش عادت می‌کنی. از اینجا از فکرها، سفرها، تجربه‌ها و هر
            چیزی که از سر گذرانده‌ام حرف می‌زنم.
          </p>
          <p>
            می‌دوم، یوگا می‌کنم، گاهی موسیقی. می‌خوانم و می‌نویسم — و آنچه می‌نویسم را گاهی با صدا
            می‌خوانم. فناوری، هوش مصنوعی و مالی را دوست دارم؛ و کار توسعه هم می‌کنم.
          </p>
          <p>ولی خب. مهم هم نیست.</p>

          <div className="about-bio-en space-y-3" dir="ltr" lang="en">
            <p className="home-eyebrow about-face-hero__eyebrow">Who am I?</p>
            <p>
              Shed 57 is the end of the world — the place you get used to it. I speak from thoughts,
              traveling, experiences, and whatever I’ve been through.
            </p>
            <p>
              I run, do yoga, make music sometimes. I read and write — and I sing what I write. I like
              technology, AI, and finance, and I do developer work.
            </p>
            <p>But yeah. It doesn’t matter.</p>
          </div>

          <div className="about-face-hero__actions flex flex-wrap gap-3 pt-2">
            <Button href="/blog" variant="default" size="md">
              هذیان
            </Button>
            <Button href="/portrait" variant="outline" size="md">
              پرتره
            </Button>
            <Button href="/voice" variant="ghost" size="md">
              صدا
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <article className="vf-card trippy-liquid p-4">
          <h2 className="mb-2 font-bold text-foreground">فکر</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            یادداشت‌هایی از ذهن، سفر، تجربه — و چیزهایی که در زندگی لمس می‌شوند.
          </p>
        </article>
        <article className="vf-card trippy-liquid p-4">
          <h2 className="mb-2 font-bold text-foreground">تصویر</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            قاب‌هایی از مسیر، شهر، طبیعت و لحظه‌هایی که دوست دارم نگه دارم.
          </p>
        </article>
        <article className="vf-card trippy-liquid p-4">
          <h2 className="mb-2 font-bold text-foreground">صدا</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            روایت‌های صوتی — خواندن نوشته‌ها، مکث‌ها، و لایه‌های نرم‌تر متن.
          </p>
        </article>
      </section>
      <style>{`
        .about-bio-en {
          margin-top: 0.75rem;
          padding-top: 0.85rem;
          border-top: 1px solid hsl(var(--border) / 0.45);
          font-size: 0.95rem;
          line-height: 1.75;
          color: hsl(var(--foreground) / 0.84);
        }
        .about-bio-en p { margin: 0; }
      `}</style>
    </SiteShell>
  )
}
