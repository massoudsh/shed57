'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  searchKindLabels,
  searchKindTones,
  type SearchKind,
  type SearchResponse,
  type SearchResult
} from '@/lib/search-types'

type Status = 'idle' | 'loading' | 'done' | 'error'

const QUICK_LINKS: Array<{ href: string; label: string; kind: SearchKind }> = [
  { href: '/blog', label: 'نوشته‌ها', kind: 'post' },
  { href: '/concepts', label: 'مفاهیم', kind: 'concept' },
  { href: '/experiences', label: 'تجربه‌ها', kind: 'experience' },
  { href: '/playbook', label: 'پلی‌بوک زندگی', kind: 'playbook' }
]

const faDigits = (value: number) =>
  String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

export function SearchClient({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<SearchResult[]>([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const [attempt, setAttempt] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Keep the URL shareable without a full navigation.
  useEffect(() => {
    const trimmed = query.trim()
    const next = trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search'
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, '', next)
    }
  }, [query])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      setTotal(0)
      setStatus('idle')
      return
    }

    const controller = new AbortController()
    setStatus('loading')

    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
          headers: { Accept: 'application/json' }
        })
        if (!response.ok) throw new Error(`search ${response.status}`)
        const data = (await response.json()) as SearchResponse
        setResults(Array.isArray(data.results) ? data.results : [])
        setTotal(typeof data.total === 'number' ? data.total : 0)
        setStatus('done')
      } catch (error) {
        if ((error as { name?: string }).name === 'AbortError') return
        setStatus('error')
      }
    }, 250)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query, attempt])

  const clear = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <div className="search-panel glass">
      <div className="search-panel__bar">
        <label className="search-field">
          <span className="sr-only">جست‌وجو در کل سایت</span>
          <span className="search-field__icon" aria-hidden>
            ⌕
          </span>
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') clear()
            }}
            placeholder="نام یک نوشته، مفهوم، تجربه یا پلی‌بوک…"
            autoComplete="off"
            spellCheck={false}
          />
        </label>

        {query.trim() ? (
          <button type="button" className="chip" onClick={clear}>
            پاک کردن
          </button>
        ) : null}
      </div>

      <p className="concept-count search-panel__count" aria-live="polite">
        {status === 'loading' && 'در حال جست‌وجو…'}
        {status === 'error' && 'جست‌وجو الان در دسترس نیست.'}
        {status === 'done' &&
          (total > 0
            ? `${faDigits(total)} نتیجه پیدا شد`
            : 'چیزی با این عبارت پیدا نشد — املای دیگری را امتحان کن.')}
        {status === 'idle' && 'همهٔ بخش‌های سایت را یک‌جا جست‌وجو کن.'}
      </p>

      {status === 'error' ? (
        <p>
          <button type="button" className="btn btn--glass" onClick={() => setAttempt((n) => n + 1)}>
            تلاش دوباره
          </button>
        </p>
      ) : null}

      {status === 'idle' ? (
        <div className="search-quick">
          <span className="search-quick__label">یا مستقیم برو به:</span>
          <div className="concept-chips">
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="chip chip--link">
                {link.label}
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
                <span
                  className="concept-card__badge"
                  data-tone={searchKindTones[result.kind]}
                >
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
                <span className="search-result__index" aria-hidden>
                  {faDigits(index + 1)}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : null}

      {status === 'done' && total > results.length ? (
        <p className="concept-count">
          {faDigits(results.length)} نتیجهٔ اول از {faDigits(total)} نتیجه نشان داده شد. عبارت
          دقیق‌تری بنویس تا باریک‌تر شود.
        </p>
      ) : null}
    </div>
  )
}
