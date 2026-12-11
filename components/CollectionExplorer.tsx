'use client'

import { useMemo, useState } from 'react'
import { CollectionCard, type CollectionItem } from '@/components/CollectionCard'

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
}

export function CollectionExplorer({
  items,
  filters,
  placeholder,
  emptyState,
  noun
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
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (activeFilter !== 'all' && item.filterKey !== activeFilter) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    })
  }, [items, activeFilter, query])

  return (
    <>
      <div className="concept-toolbar">
        <label className="search-field">
          <span className="sr-only">{placeholder}</span>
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
            placeholder={placeholder}
          />
        </label>

        {usableFilters.length > 2 ? (
          <div className="concept-chips" role="group" aria-label="فیلتر">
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

      <p className="concept-count" aria-live="polite">
        {visible.length > 0
          ? `${visible.length} ${noun}`
          : emptyState}
      </p>

      {visible.length > 0 ? (
        <div className="concept-grid">
          {visible.map((item) => (
            <CollectionCard key={item.slug} item={item} />
          ))}
        </div>
      ) : null}
    </>
  )
}
