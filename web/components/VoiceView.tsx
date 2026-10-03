'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'

const episodes = [
  {
    title: 'پادکست رستگاری در سوئه چاله',
    description: 'یک روایت صوتی شخصی درباره مکث، مسیر و جست‌وجوی رستگاری.',
    audio: '/audio/rastegari.mp3',
    category: 'podcast'
  }
]

const categories = [
  { id: 'all', label: 'همه' },
  { id: 'podcast', label: 'پادکست' },
  { id: 'narration', label: 'روایت صوتی' }
]

export function VoiceView() {
  const [filter, setFilter] = useState('all')
  const list = useMemo(
    () => (filter === 'all' ? episodes : episodes.filter((e) => e.category === filter)),
    [filter]
  )

  return (
    <div dir="rtl" className="space-y-6">
      <section className="page-media-hero trippy-liquid p-6 flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="home-eyebrow">آرشیو شنیدنی سوله ۵۷</p>
          <h2 className="text-2xl font-bold">گاهی باید فقط شنید.</h2>
          <p className="text-muted-foreground">پادکست‌ها و روایت‌های صوتی؛ مکث‌ها و فکرهایی که با صدا کامل‌تر می‌شوند.</p>
        </div>
        <Image src="/logo.jpeg" alt="نشان سوله ۵۷" width={150} height={150} className="audio-cover rounded-xl" />
      </section>
      <div className="voice-filters flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="shell-control vf-btn vf-btn--outline vf-btn--sm"
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="voice-list space-y-4">
        {list.map((episode) => (
          <article key={episode.title} className="voice-item card-surface trippy-liquid p-5">
            <p className="home-eyebrow">روایت صوتی</p>
            <h2 className="text-xl font-bold">{episode.title}</h2>
            <p className="text-muted-foreground">{episode.description}</p>
            <audio className="mt-4 w-full" controls preload="metadata" src={episode.audio} />
          </article>
        ))}
      </div>
    </div>
  )
}
