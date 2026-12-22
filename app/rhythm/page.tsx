import type { Metadata } from 'next'
import {
  dayEnd,
  dayStart,
  formatHour,
  practices,
  rhythmBlocks
} from '@/lib/rhythm'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'ریتم روز',
  description: 'برنامهٔ ۱۷ ساعتهٔ روز از پنج صبح تا ده شب: روزهٔ ۱۲:۱۲، یوگا، کتاب و پادکست، موسیقی.',
  path: '/rhythm'
})

const kindLabels: Record<string, string> = {
  practice: 'تمرین',
  work: 'کار',
  meal: 'غذا',
  rest: 'استراحت'
}

export default function RhythmPage() {
  const hours = Array.from({ length: dayEnd - dayStart }, (_, index) => dayStart + index)

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">۱۷ ساعت</span>
        <h1 className="page-head__title">ریتم روز</h1>
        <p className="page-head__lede">
          روز از پنج صبح تا ده شب. در این هفده ساعت چهار چیز تکرار می‌شود که بیشتر از بقیه
          شکل روز را می‌سازند: روزه، یوگا، خواندن و شنیدن، و موسیقی.
        </p>
      </header>

      <section className="rhythm-grid glass" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="sr-only">
          جدول ساعتی
        </h2>

        <ol className="timeline">
          {hours.map((hour) => {
            const block = rhythmBlocks.find(
              (item) => hour >= item.start && hour < item.end
            )
            return (
              <li key={hour} className="timeline__row" data-filled={Boolean(block)}>
                <span className="timeline__time" dir="ltr">
                  {formatHour(hour)}
                </span>
                {block && block.start === hour ? (
                  <div className="timeline__block" data-kind={block.kind}>
                    <span className="timeline__kind">{kindLabels[block.kind]}</span>
                    <strong className="timeline__title">{block.title}</strong>
                    {block.detail ? (
                      <span className="timeline__detail">{block.detail}</span>
                    ) : null}
                    <span className="timeline__range" dir="ltr">
                      {formatHour(block.start)} — {formatHour(block.end)}
                    </span>
                  </div>
                ) : block ? (
                  <span className="timeline__cont" aria-hidden />
                ) : (
                  <span className="timeline__empty">—</span>
                )}
              </li>
            )
          })}
        </ol>

        <p className="rhythm-note">
          این چیدمان پیش‌نویس است. با زندگی واقعی اصلاح می‌شود، نه برعکس.
        </p>
      </section>

      <section className="section" aria-labelledby="practices-title">
        <div className="section__head">
          <h2 id="practices-title" className="section__title">
            چهار تکرار روز
          </h2>
        </div>

        <div className="practice-grid">
          {practices.map((practice) => (
            <article key={practice.key} className="practice glass" data-key={practice.key}>
              <span className="practice__window" dir="ltr">
                {practice.window}
              </span>
              <h3 className="practice__title">{practice.title}</h3>
              <p className="practice__line">{practice.line}</p>
              <p className="practice__detail">{practice.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
