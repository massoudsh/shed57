'use client'

import Link from 'next/link'
import { useState } from 'react'

interface SearchItem {
  slug: string
  title: string
  description: string
  url: string
}

export function SearchClient() {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<SearchItem[]>([])
  const [loading, setLoading] = useState(false)

  return (
    <div className="space-y-4" dir="rtl">
      <p className="text-muted-foreground">عبارت را بنویسید و Enter بزنید.</p>
      <input
        className="card-surface w-full rounded-md px-3 py-2"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={async (e) => {
          if (e.key !== 'Enter') return
          setLoading(true)
          const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
          const data = (await res.json()) as { items: SearchItem[] }
          setItems(data.items)
          setLoading(false)
        }}
        placeholder="جستجو در نوشته‌ها…"
      />
      {loading ? <p>…</p> : null}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.slug} className="vf-card trippy-liquid p-4">
            <Link href={item.url}>
              <strong>{item.title}</strong>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
