'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

interface SearchItem {
  slug: string
  title: string
  description: string
  url: string
}

const DEBOUNCE_MS = 250

export function SearchClient() {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<SearchItem[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const requestId = useRef(0)

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setItems([])
      setSearched(false)
      setLoading(false)
      return
    }

    const id = ++requestId.current
    setLoading(true)
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`)
        const data = (await res.json()) as { items: SearchItem[] }
        if (id !== requestId.current) return
        setItems(data.items ?? [])
        setSearched(true)
      } catch {
        if (id === requestId.current) {
          setItems([])
          setSearched(true)
        }
      } finally {
        if (id === requestId.current) setLoading(false)
      }
    }, DEBOUNCE_MS)

    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <div className="space-y-4" dir="rtl">
      <div className="search-field">
        <input
          type="search"
          className="card-surface w-full rounded-md px-3 py-2"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setQuery('')
          }}
          placeholder="جستجو در نوشته‌ها…"
          aria-label="جستجو در نوشته‌ها"
          autoFocus
        />
        {loading ? <span className="search-field__hint">…</span> : null}
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {query.trim().length < 2
          ? 'حداقل دو حرف بنویسید؛ نتایج هم‌زمان با تایپ می‌آیند.'
          : loading
            ? 'در حال جستجو…'
            : searched
              ? items.length > 0
                ? `${items.length} نتیجه`
                : 'نتیجه‌ای پیدا نشد.'
              : ''}
      </p>

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.slug} className="vf-card p-4">
            <Link href={item.url} className="block space-y-1">
              <strong>{item.title}</strong>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
