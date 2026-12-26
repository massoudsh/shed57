'use client'

import { useMemo, useState } from 'react'
import { CollectionCard, type CollectionItem } from '@/components/CollectionCard'
import { faDigits, includesNormalized } from '@/lib/persian'

export interface ExplorerFilter {
  key: string
  label: string
}

interface CollectionExplorerProps {
  items: CollectionItem[]
  filters: ExplorerFilter[]
  placeholder: string
  emptyState: string
  /** Plural noun used in the live count, e.g. «مفهوم». */
  noun: string
  /** Use the minimal card layout (no date/tag row). */
  compact?: boolean
}

export function CollectionExplorer({
  items,
  filters,
  placeholder,
  emptyState,
  noun,
  compact = false
}: CollectionExplorerProps) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  // Only offer a filter that actually has entries behind it.
  const usableFilters = useMemo(() => {
    return filters.filter(
      (filter) =>
        filter.key === 'all' || items.some((item) => item.filterKey === filter.key)
    )
  }, [filters, items])

  const visible = useMemo(() => {
    const trimmed = query.trim()
    return items.filter((item) => {
      if (activeFilter !== 'all' && item.filterKey !== activeFilter) return false
      if (!trimmed) return true
      return (
        includesNormalized(item.title, trimmed) ||
        includesNormalized(item.summary, trimmed) ||
        item.tags.some((tag) => includesNormalized(tag, trimmed))
      )
    })
  }, [items, activeFilter, query])

  const filtered = query.trim().length > 0 || activeFilter !== 'all'

  const reset = () => {
    setQuery('')
    setActiveFilter('all')
  }

  return (
    <div className="explorer">
      <div className="explorer__toolbar">
        <label className="search-field">
          <span className="sr-only">{placeholder}</span>
          <svg
            className="search-field__icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.2 4.2" />
          </svg>
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setQuery('')
            }}
            placeholder={placeholder}
          />
        </label>

        {usableFilters.length > 2 ? (
          <div className="explorer__filters" role="group" aria-label="فیلتر">
            {usableFilters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className="chip"
                aria-pressed={activeFilter === filter.key}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="explorer__status">
        <p className="explorer__count" aria-live="polite">
          {visible.length > 0
            ? filtered
              ? `${faDigits(visible.length)} از ${faDigits(items.length)} ${noun}`
              : `${faDigits(visible.length)} ${noun}`
            : emptyState}
        </p>
        {filtered ? (
          <button type="button" className="explorer__reset" onClick={reset}>
            پاک کردن فیلترها
          </button>
        ) : null}
      </div>

      {visible.length > 0 ? (
        <div className="collection-grid">
          {visible.map((item) => (
            <CollectionCard key={item.slug} item={item} compact={compact} />
          ))}
        </div>
      ) : null}
    </div>
  )
}
