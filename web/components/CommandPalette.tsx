'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BulbIcon } from '@/components/BulbIcon'
import { siteConfig } from '@/lib/site-config'

interface PaletteItem {
  id: string
  label: string
  hint?: string
  href: string
  group: 'pages' | 'posts'
}

const OPEN_EVENT = 'open-command-palette'

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

/**
 * ⌘K / Ctrl+K quick jump: filters site pages and searches posts in one place,
 * so the eleven-item header nav never has to wrap into a wall of links.
 */
export function CommandPalette({ isRTL }: { isRTL: boolean }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [posts, setPosts] = useState<PaletteItem[]>([])
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const requestId = useRef(0)

  const pages = useMemo<PaletteItem[]>(
    () =>
      siteConfig.header.menu.map((item) => ({
        id: `page-${item.link}`,
        label: item.title,
        hint: item.link,
        href: item.link,
        group: 'pages' as const
      })),
    []
  )

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return pages
    return pages.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint?.toLowerCase().includes(q)
    )
  }, [pages, query])

  const items = useMemo(() => [...filteredPages, ...posts], [filteredPages, posts])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_EVENT, onOpen)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setPosts([])
    setActive(0)
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => inputRef.current?.focus(), 20)
    return () => {
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [open])

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setPosts([])
      setLoading(false)
      return
    }
    const id = ++requestId.current
    setLoading(true)
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
        const data = (await res.json()) as {
          items: { slug: string; title: string; description: string; url: string }[]
        }
        if (id !== requestId.current) return
        setPosts(
          (data.items ?? []).slice(0, 6).map((post) => ({
            id: `post-${post.slug}`,
            label: post.title,
            hint: post.description,
            href: post.url,
            group: 'posts' as const
          }))
        )
      } catch {
        if (id === requestId.current) setPosts([])
      } finally {
        if (id === requestId.current) setLoading(false)
      }
    }, 220)
    return () => window.clearTimeout(timer)
  }, [query])

  useEffect(() => {
    setActive((index) => Math.min(index, Math.max(0, items.length - 1)))
  }, [items.length])

  useEffect(() => {
    const node = listRef.current?.querySelector<HTMLElement>('[data-active="true"]')
    node?.scrollIntoView({ block: 'nearest' })
  }, [active])

  if (!open) return null

  const go = (item: PaletteItem | undefined) => {
    if (!item) return
    setOpen(false)
    router.push(item.href)
  }

  return (
    <div className="palette-overlay" role="presentation" onMouseDown={() => setOpen(false)}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={isRTL ? 'جست‌وجوی سریع' : 'Quick search'}
        dir={isRTL ? 'rtl' : 'ltr'}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="palette__field">
          <BulbIcon name="bulb-search" size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setOpen(false)
                return
              }
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActive((index) => Math.min(index + 1, items.length - 1))
              }
              if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActive((index) => Math.max(index - 1, 0))
              }
              if (event.key === 'Enter') {
                event.preventDefault()
                go(items[active])
              }
            }}
            placeholder={isRTL ? 'برو به صفحه یا جست‌وجو در نوشته‌ها…' : 'Jump to a page or search posts…'}
            aria-label={isRTL ? 'جست‌وجوی سریع' : 'Quick search'}
            aria-controls="palette-results"
            aria-activedescendant={items[active]?.id}
            role="combobox"
            aria-expanded="true"
            autoComplete="off"
          />
          <kbd>ESC</kbd>
        </div>

        <ul id="palette-results" className="palette__list" role="listbox" ref={listRef}>
          {items.length === 0 ? (
            <li className="palette__empty">
              {loading
                ? isRTL
                  ? 'در حال جست‌وجو…'
                  : 'Searching…'
                : isRTL
                  ? 'چیزی پیدا نشد.'
                  : 'Nothing found.'}
            </li>
          ) : null}

          {items.map((item, index) => (
            <li
              key={item.id}
              id={item.id}
              role="option"
              aria-selected={index === active}
              data-active={index === active}
              className="palette__item"
              onMouseEnter={() => setActive(index)}
              onMouseDown={(event) => {
                event.preventDefault()
                go(item)
              }}
            >
              <BulbIcon name={item.group === 'pages' ? 'bulb-globe' : 'bulb-book'} size={16} />
              <span className="palette__label">{item.label}</span>
              {item.group === 'posts' && item.hint ? (
                <span className="palette__hint">{item.hint}</span>
              ) : null}
            </li>
          ))}
        </ul>

        <div className="palette__footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {isRTL ? 'جابه‌جایی' : 'move'}
          </span>
          <span>
            <kbd>↵</kbd> {isRTL ? 'رفتن' : 'open'}
          </span>
          <a href="/search" className="palette__all">
            {isRTL ? 'جست‌وجوی کامل' : 'Full search'}
          </a>
        </div>
      </div>
    </div>
  )
}
