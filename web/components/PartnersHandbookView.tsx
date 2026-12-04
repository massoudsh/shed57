import '@/styles/pages/partners-handbook.css'
import { actionSteps, partnersHandbookCategories, type Principle } from '@/data/partners-handbook'

function renderDoBox(label: string, value: string | string[] | undefined, className: string) {
  if (!value) return null
  const text = Array.isArray(value) ? value.join(' · ') : value
  return (
    <div className={`ph-do-box ${className}`}>
      <span className="ph-do-label">{label}</span>
      <p>{text}</p>
    </div>
  )
}

export function PartnersHandbookView() {
  return (
    <div className="ph-root space-y-12" dir="rtl">
      <section className="ph-hero relative overflow-hidden rounded-2xl p-8 md:p-12 trippy-liquid">
        <div className="relative z-10">
          <p className="mb-2 text-sm font-semibold tracking-widest uppercase" style={{ color: '#f59e0b' }}>
            Strategic Covenant for Lasting Partnership
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-tight md:text-4xl">منشور راهبردی ماندگاری شراکت</h1>
          <p className="max-w-2xl text-base leading-relaxed opacity-80">
            این سند چارچوبی برای شراکت آگاهانه، شفاف و قابل بازبینی است. اصول زیر نه قواعد خشک، که معماری یک رابطهٔ زنده‌اند.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {partnersHandbookCategories.map((c) => (
              <span key={c.id} className="ph-cat-badge" style={{ ['--cat-color' as string]: c.color }}>
                {c.emoji} {c.label}
              </span>
            ))}
          </div>
        </div>
        <div className="ph-hero-orb ph-hero-orb-1" />
        <div className="ph-hero-orb ph-hero-orb-2" />
      </section>

      {partnersHandbookCategories.map((cat) => (
        <section key={cat.id} className="space-y-5">
          <div className="ph-cat-header" style={{ ['--cat-color' as string]: cat.color }}>
            <span className="ph-cat-icon">{cat.emoji}</span>
            <h2 className="ph-cat-title">{cat.label}</h2>
            <div className="ph-cat-line" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {(cat.principles as Principle[]).map((p) => (
              <article key={`${cat.id}-${p.num}`} className="ph-card trippy-liquid" style={{ ['--card-color' as string]: cat.color }}>
                <div className="ph-card-num">اصل {p.num}</div>
                <h3 className="ph-card-title">
                  {p.title}
                  {p.subtitle ? <span className="ph-card-subtitle">{p.subtitle}</span> : null}
                </h3>
                {p.intro ? <p className="ph-card-intro">{p.intro}</p> : null}
                {p.body ? <p className="ph-card-body-text">{p.body}</p> : null}
                {p.items ? (
                  <ul className="ph-list">
                    {p.items.map((item) => (
                      <li key={item.slice(0, 20)} className="ph-list-item">
                        <span className="ph-list-dot" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {renderDoBox('ممنوع', p.forbidden, 'ph-forbidden')}
                {renderDoBox('الزامی', p.required, 'ph-required')}
                {p.note ? <p className="ph-card-note">💡 {p.note}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ))}

      <section>
        <h2 className="mb-4 text-xl font-bold">گام‌های عملی</h2>
        <ol className="list-decimal space-y-2 ps-6 text-muted-foreground">
          {actionSteps.map((step) => (
            <li key={step.slice(0, 24)}>{step}</li>
          ))}
        </ol>
      </section>
    </div>
  )
}
