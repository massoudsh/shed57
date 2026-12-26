import type { Metadata } from 'next'
import Link from 'next/link'
import { CharterGames } from '@/components/CharterGames'
import { ReadingProgress } from '@/components/ReadingProgress'
import { actionSteps, charterCategories } from '@/lib/charter'
import { charterGames } from '@/lib/charter-games'
import { faDigits } from '@/lib/persian'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'مرام‌نامه',
  description: 'مرام‌نامهٔ شرکا — چارچوبی برای ساختن و نگه‌داشتن یک رابطهٔ بالغ.',
  path: '/playbook/charter'
})

export default function CharterPage() {
  const principleCount = charterCategories.reduce(
    (total, category) => total + category.principles.length,
    0
  )

  return (
    <>
      <ReadingProgress />

      <header className="page-head">
        <span className="eyebrow">دفترچهٔ زندگی · سند زنده</span>
        <h1 className="page-head__title">مرام‌نامهٔ شرکا</h1>
        <p className="page-head__lede">
          این سند از سر نیاز نوشته نشده؛ از سر انتخاب. چارچوبی است برای اینکه در روزهای خوب
          به هم یادآوری کند چرا اینجاییم، و در روزهای سخت معلوم کند چه کارهایی دیگر مجاز نیست.
        </p>
        <p className="page-head__meta">
          <span>{faDigits(principleCount)} اصل</span>
          <span aria-hidden="true">·</span>
          <span>{faDigits(charterCategories.length)} حوزه</span>
          <span aria-hidden="true">·</span>
          <span>بازبینی هر ۶ ماه</span>
          <span aria-hidden="true">·</span>
          <span>{faDigits(charterGames.length)} بازی استراتژیک</span>
        </p>
      </header>

      <nav className="charter-toc" aria-label="فهرست مرام‌نامه">
        {charterCategories.map((category) => (
          <a key={category.id} href={`#${category.id}`} className="charter-toc__item">
            <span aria-hidden>{category.emoji}</span>
            {category.label}
          </a>
        ))}
        <a href="#games" className="charter-toc__item">
          <span aria-hidden>♟</span>
          بازی‌های استراتژیک
        </a>
      </nav>

      {charterCategories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="charter-section"
          aria-labelledby={`${category.id}-title`}
        >
          <header className="charter-section__head">
            <span className="charter-section__emoji" aria-hidden>
              {category.emoji}
            </span>
            <h2 id={`${category.id}-title`} className="charter-section__title">
              {category.label}
            </h2>
          </header>

          <div className="principle-grid">
            {category.principles.map((principle) => (
              <article
                key={principle.num}
                className="principle glass"
                data-tone={category.tone}
              >
                <div className="principle__head">
                  <span className="principle__num" aria-hidden>
                    {principle.num}
                  </span>
                  <div>
                    <h3 className="principle__title">{principle.title}</h3>
                    {principle.subtitle ? (
                      <p className="principle__subtitle" dir="ltr">
                        {principle.subtitle}
                      </p>
                    ) : null}
                  </div>
                </div>

                {principle.intro ? (
                  <p className="principle__intro">{principle.intro}</p>
                ) : null}
                {principle.body ? <p className="principle__body">{principle.body}</p> : null}

                {principle.items ? (
                  <ul className="principle__list">
                    {principle.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {principle.types ? (
                  <dl className="principle__types">
                    {principle.types.map((type) => (
                      <div key={type.label}>
                        <dt>{type.label}</dt>
                        <dd>{type.desc}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {principle.steps ? (
                  <ol className="principle__steps">
                    {principle.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                ) : null}

                {principle.levels ? (
                  <ul className="principle__levels">
                    {principle.levels.map((level) => (
                      <li key={level.label}>
                        <span aria-hidden>{level.dot}</span>
                        <strong>{level.label}</strong>
                        <span>{level.desc}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {principle.forbidden ? (
                  <p className="principle__rule" data-kind="forbidden">
                    <span className="principle__rule-label">ممنوع</span>
                    {principle.forbidden}
                  </p>
                ) : null}

                {principle.required ? (
                  <p className="principle__rule" data-kind="required">
                    <span className="principle__rule-label">الزامی</span>
                    {principle.required}
                  </p>
                ) : null}

                {principle.note ? <p className="principle__note">{principle.note}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ))}

      <CharterGames />

      <section className="charter-actions glass" aria-labelledby="actions-title">
        <h2 id="actions-title" className="charter-actions__title">
          قدم‌های اجرا
        </h2>
        <p className="charter-actions__lede">
          خواندن کافی نیست. این پنج کار، سند را از متن به عمل تبدیل می‌کند.
        </p>
        <ol className="principle__steps">
          {actionSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link className="btn btn--glass" href="/playbook">
          بازگشت به دفترچهٔ زندگی
        </Link>
      </section>
    </>
  )
}
