'use client'

import { useMemo, useState } from 'react'
import { ConceptCard, type ConceptCardData } from '@/components/ConceptCard'
import { mediaLabels, type ConceptMedia } from '@/lib/concept-types'

type Filter = 'all' | ConceptMedia

const filterOrder: Filter[] = ['all', 'text', 'image', 'audio', 'mixed']

export function ConceptExplorer({ concepts }: { concepts: ConceptCardData[] }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const available = useMemo(() => {
    const present = new Set(concepts.map((concept) => concept.media))
    return filterOrder.filter((key) => key === 'all' || present.has(key as ConceptMedia))
  }, [concepts])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return concepts.filter((concept) => {
      if (filter !== 'all' && concept.media !== filter) return false
      if (!q) return true
      return (
        concept.title.toLowerCase().includes(q) ||
        concept.summary.toLowerCase().includes(q) ||
        concept.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    })
  }, [concepts, filter, query])

  return (
    <>
      <div className="concept-toolbar">
        <label className="search-field">
          <span className="sr-only">جست‌وجو در مفاهیم</span>
          <span className="search-field__icon" aria-hidden>
            ⌕
          </span>
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setQuery('')
            }}
            placeholder="دنبال چه مفهومی می‌گردی؟"
          />
        </label>

        {available.length > 2 ? (
          <div className="concept-chips" role="group" aria-label="فیلتر نوع مفهوم">
            {available.map((key) => (
              <button
                key={key}
                type="button"
                className="chip"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {key === 'all' ? 'همه' : mediaLabels[key as ConceptMedia]}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <p className="concept-count" aria-live="polite">
        {visible.length > 0
          ? `${visible.length} مفهوم`
          : 'چیزی با این نام پیدا نشد — شاید وقتش رسیده خودت تعریفش کنی.'}
      </p>

      {visible.length > 0 ? (
        <div className="concept-grid">
          {visible.map((concept) => (
            <ConceptCard key={concept.slug} concept={concept} />
          ))}
        </div>
      ) : null}
    </>
  )
}
