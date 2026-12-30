'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { faDigits } from '@/lib/persian'
import {
  searchKindLabels,
  searchKindTones,
  searchKinds,
  type SearchCounts,
  type SearchKind,
  type SearchResponse,
  type SearchResult
} from '@/lib/search-types'

type Status = 'idle' | 'loading' | 'done' | 'error'
export type SearchKindFilter = SearchKind | 'all'

const QUICK_LINKS: Array<{ href: string; label: string; hint: string }> = [
  { href: '/rama', label: 'سرزمین راما', hint: 'آینده‌ای که تصویر کرده‌ام' },
  { href: '/blog', label: 'نوشته‌ها', hint: 'یادداشت‌ها و روایت‌ها' },
  { href: '/experiences', label: 'تجربه‌ها', hint: 'زیسته‌های من' },
  { href: '/concepts', label: 'مفاهیم', hint: 'واژه‌نامهٔ زنده' },
  { href: '/fekrgah', label: 'فکرگاه', hint: 'مغزِ جمعیِ فکرها و هم‌فکر' },
  { href: '/playbook', label: 'دفترچهٔ زندگی', hint: 'چارچوب‌ها و دستورالعمل‌ها' },
  { href: '/architecture', label: 'معماری', hint: 'سلیقه و فضا؛ بروتالیسم و ژاپندی' },
  { href: '/observers', label: 'ناظرها', hint: 'مشاهدات سردِ انحرافِ خطِ زمان' }
]

const EMPTY_COUNTS: SearchCounts = {
  post: 0,
  experience: 0,
  concept: 0,
  playbook: 0,
  architecture: 0,
  observer: 0,
  page: 0,
  tool: 0
}

interface SearchClientProps {
  initialQuery: string
  initialKind?: SearchKindFilter
}

export function SearchClient({ initialQuery, initialKind = 'all' }: SearchClientProps) {
  const [query, setQuery] = useState(initialQuery)
  const [kind, setKind] = useState<SearchKindFilter>(initialKind)
  const [results, setResults] = useState<SearchResult[]>([])
  const [total, setTotal] = useState(0)
  const [counts, setCounts] = useState<SearchCounts>(EMPTY_COUNTS)
  const [status, setStatus] = useState<Status>(initialQuery.trim() ? 'loading' : 'idle')
  const [attempt, setAttempt] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const allCount = useMemo(
    () => searchKinds.reduce((sum, key) => sum + counts[key], 0),
    [counts]
  )

  // Keep the URL shareable without a full navigation.
  useEffect(() => {
    const trimmed = query.trim()
    const params = new URLSearchParams()
    if (trimmed) params.set('q', trimmed)
    if (kind !== 'all') params.set('kind', kind)
    const search = params.toString()
    const next = search ? `/search?${search}` : '/search'
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, '', next)
    }
  }, [query, kind])

  // Pressing «/» anywhere on the page jumps into the search field.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return
      }
      event.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      setTotal(0)
      setCounts(EMPTY_COUNTS)
      setStatus('idle')
      return
    }

    const controller = new AbortController()
    setStatus('loading')

    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q: trimmed })
        if (kind !== 'all') params.set('kind', kind)
        const response = await fetch(`/api/search?${params.toString()}`, {
          signal: controller.signal,
          headers: { Accept: 'application/json' }
        })
        if (!response.ok) throw new Error(`search ${response.status}`)
        const data = (await response.json()) as SearchResponse
        setResults(Array.isArray(data.results) ? data.results : [])
        setTotal(typeof data.total === 'number' ? data.total : 0)
        setCounts(data.counts ?? EMPTY_COUNTS)
        setStatus('done')
      } catch (error) {
        if ((error as { name?: string }).name === 'AbortError') return
        setStatus('error')
      }
    }, 220)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query, kind, attempt])

  const clear = () => {
    setQuery('')
    setKind('all')
    inputRef.current?.focus()
  }

  const hasQuery = query.trim().length > 0
  const kindFilters: Array<{ key: SearchKindFilter; label: string; count: number }> = [
    { key: 'all', label: 'همه', count: allCount },
    ...searchKinds.map((key) => ({ key, label: searchKindLabels[key], count: counts[key] }))
  ]

  return (
    <div className="search-panel glass">
      <div className="search-panel__bar">
        <label className="search-field search-field--lg">
          <span className="sr-only">جست‌وجو در کل سایت</span>
          <svg
            className="search-field__icon"
            viewBox="0 0 24 24"
            width="20"
            height="20"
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
            ref={inputRef}
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') clear()
            }}
            placeholder="نام یک نوشته، تجربه، مفهوم، دفترچه یا معماری…"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="search-field__kbd" aria-hidden="true">
            /
          </kbd>
        </label>

        {hasQuery ? (
          <button type="button" className="chip chip--ghost" onClick={clear}>
            پاک کردن
          </button>
        ) : null}
      </div>

      <p className="search-panel__status" aria-live="polite">
        {status === 'loading' && 'در حال جست‌وجو…'}
        {status === 'error' && 'جست‌وجو الان در دسترس نیست.'}
        {status === 'done' &&
          (total > 0
            ? `${faDigits(total)} نتیجه پیدا شد`
            : 'چیزی با این عبارت پیدا نشد — املای دیگری را امتحان کن.')}
        {status === 'idle' &&
          'نوشته‌ها، تجربه‌ها، مفاهیم، دفترچه‌ها و معماری‌ها را یک‌جا جست‌وجو کن؛ «ي» و «ی» یکی حساب می‌شوند.'}
      </p>

      {status === 'error' ? (
        <button
          type="button"
          className="btn btn--glass"
          onClick={() => setAttempt((value) => value + 1)}
        >
          تلاش دوباره
        </button>
      ) : null}

      {status !== 'idle' && status !== 'error' ? (
        <div className="search-filters" role="group" aria-label="فیلتر نوع نتیجه">
          {kindFilters.map((filter) => {
            const disabled = filter.count === 0 && filter.key !== 'all'
            return (
              <button
                key={filter.key}
                type="button"
                className="chip chip--count"
                aria-pressed={kind === filter.key}
                disabled={disabled}
                onClick={() => setKind(filter.key)}
              >
                {filter.label}
                <span className="chip__count" aria-hidden="true">
                  {faDigits(filter.count)}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}

      {status === 'idle' ? (
        <div className="search-quick">
          <p className="search-quick__label">یا مستقیم برو به:</p>
          <div className="search-quick__grid">
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="search-quick__card">
                <strong>{link.label}</strong>
                <span>{link.hint}</span>
                <span className="search-quick__arrow" aria-hidden="true">
                  ←
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {results.length > 0 ? (
        <ol className="search-results">
          {results.map((result, index) => (
            <li key={`${result.kind}-${result.href}`}>
              <Link href={result.href} className="search-result">
                <span className="badge" data-tone={searchKindTones[result.kind]}>
                  {searchKindLabels[result.kind]}
                </span>
                <span className="search-result__body">
                  <strong className="search-result__title">{result.title}</strong>
                  {result.summary ? (
                    <span className="search-result__summary">{result.summary}</span>
                  ) : null}
                  {result.snippet && result.snippet !== result.summary ? (
                    <span className="search-result__snippet" dir="auto">
                      {result.snippet}
                    </span>
                  ) : null}
                </span>
                <span className="search-result__index" aria-hidden="true">
                  {faDigits(index + 1)}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : null}

      {status === 'done' && total > results.length ? (
        <p className="search-panel__more">
          {faDigits(results.length)} نتیجهٔ اول از {faDigits(total)} نتیجه نشان داده شد. عبارت
          دقیق‌تری بنویس یا فیلتر را عوض کن.
        </p>
      ) : null}
    </div>
  )
}
