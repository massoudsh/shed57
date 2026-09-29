'use client'

import { useMemo, useState } from 'react'
import { frameworkItems, timelineSegments } from '@/data/framework'

export function FrameworkView() {
  const [active, setActive] = useState<string>('all')
  const filtered = useMemo(
    () => (active === 'all' ? frameworkItems : frameworkItems.filter((item) => item.section === active)),
    [active]
  )

  return (
    <div className="space-y-10" dir="rtl">
      <section className="page-media-hero trippy-liquid p-6">
        <h2 className="text-2xl font-bold">چارچوب ۱۸ ساعته</h2>
        <p className="mt-2 text-muted-foreground">برنامه روزانه برای تمرکز، ارتباط، خلاقیت و استراحت آگاهانه.</p>
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="vf-btn vf-btn--sm vf-btn--outline" data-active={active === 'all'} onClick={() => setActive('all')}>
          همه
        </button>
        {timelineSegments.map((seg) => (
          <button
            key={seg.id}
            type="button"
            className="vf-btn vf-btn--sm vf-btn--ghost"
            onClick={() => setActive(seg.id)}
            style={{ borderColor: seg.color }}
          >
            {seg.emoji} {seg.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.id} className="vf-card trippy-liquid p-5" style={{ borderColor: item.color }}>
            <p className="text-sm opacity-70">
              {item.emoji} {item.timeBlock}
            </p>
            <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
            {'steps' in item && Array.isArray(item.steps) ? (
              <ul className="mt-3 space-y-1 text-sm">
                {item.steps.map((step: { label: string; duration: string }) => (
                  <li key={step.label}>
                    {step.label} — {step.duration}
                  </li>
                ))}
              </ul>
            ) : null}
            {'content' in item && typeof item.content === 'string' ? (
              <div className="prose prose-sm mt-4 max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: item.content }} />
            ) : null}
          </article>
        ))}
      </div>
    </div>
  )
}
