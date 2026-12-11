import type { Metadata } from 'next'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'درباره',
  description: 'دربارهٔ سوله ۵۷ و نویسنده‌اش.'
}

export default function AboutPage() {
  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">درباره</h1>
        <p className="page-head__lede">
          سوله ۵۷ کارگاه شخصی من است؛ جایی برای ثبت مواجهه‌ها، روایت‌های ذهنی و جست‌وجوی
          آگاهی.
        </p>
      </header>

      <section className="about-panel glass" aria-labelledby="about-body">
        <h2 id="about-body" className="sr-only">
          معرفی
        </h2>
        <div className="prose">
          <p>
            اینجا یادداشت‌هایی دربارهٔ ذهن، آگاهی، سفر و تجربه‌های زیسته جمع می‌شود. هر نوشته
            ادامه‌ای است بر نوشته‌های پیشین؛ بازنویسی مداوم جهان‌های درونی.
          </p>
          <p>
            سوله ۵۷ در نسخه‌های مختلف بازسازی شده است و این نسخه ساده‌ترین شکل آن است: چند
            صفحه، چند نوشته، و فضایی برای افزودن بخش‌های تازه یکی‌یکی.
          </p>
        </div>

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
    </>
  )
}
