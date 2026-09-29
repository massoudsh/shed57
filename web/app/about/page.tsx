import type { Metadata } from 'next'
import { Button } from '@/components/Button'
import { SiteShell } from '@/components/SiteShell'

export const metadata: Metadata = {
  title: 'من کیستم؟',
  description: 'درباره مسعود شمیرانی و سوله ۵۷'
}

const portraitSrc = '/images/portrait/massoud.jpg'

export default function AboutPage() {
  return (
    <SiteShell lang="fa">
      <section
        dir="rtl"
        className="about-face-hero trippy-liquid"
        style={{ ['--about-face' as string]: `url('${portraitSrc}')` }}
        aria-label="پرتره مسعود شمیرانی در پس‌زمینه"
      >
        <div className="about-face-hero__overlay" aria-hidden />
        <div className="about-face-hero__content space-y-4">
          <p className="home-eyebrow about-face-hero__eyebrow">دربارهٔ مسعود و سوله ۵۷</p>
          <p>
            سوله ۵۷ مرام نامه‌ای دیجیتال برای ثبت مواجهه‌های ذهنی، تجربه‌های بدن و گفت‌وگو میان شهود و علم
            است. اینجا هر نسخه ادامه‌ای از نسخه قبل محسوب می‌شود؛ بازخوانی مداوم مفاهیمی که در سفر، کار و
            سکوت ساخته می‌شوند.
          </p>
          <p>
            تمرکز اصلی این سوله بر ترکیب فناوری، آگاهی و زیست روزمره است؛ از ساخت محصولات داده‌محور گرفته
            تا آزمایش‌های کوچک درباره تغذیه، حرکت و هم‌نشینی انسان و ماشین.
          </p>
          <p>
            اگر این مسیر برایتان آشناست یا روایت مشابهی دارید، در هذیان بمانید و یادداشت‌ها و صداهای تازه
            را دنبال کنید.
          </p>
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
          <p className="text-sm leading-7 text-muted-foreground">یادداشت‌هایی درباره آگاهی، فناوری و تجربه زیسته.</p>
        </article>
        <article className="vf-card trippy-liquid p-4">
          <h2 className="mb-2 font-bold text-foreground">تصویر</h2>
          <p className="text-sm leading-7 text-muted-foreground">پرتره‌هایی از مسیر، شهر، طبیعت و لحظه‌های گذرا.</p>
        </article>
        <article className="vf-card trippy-liquid p-4">
          <h2 className="mb-2 font-bold text-foreground">صدا</h2>
          <p className="text-sm leading-7 text-muted-foreground">روایت‌های صوتی برای شنیدن مکث‌ها و لایه‌های درونی متن.</p>
        </article>
      </section>
    </SiteShell>
  )
}
