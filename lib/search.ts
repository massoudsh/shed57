import { discoveryPages } from '@/lib/discovery'
import { collectPublications } from '@/lib/publications'
import { normalizePersian } from '@/lib/persian'
import {
  searchKinds,
  type SearchCounts,
  type SearchKind,
  type SearchResult
} from '@/lib/search-types'

export { normalizePersian }

interface IndexedItem extends SearchResult {
  date: number
  plain: string
  titleNorm: string
  summaryNorm: string
  tagsNorm: string[]
  plainNorm: string
}

export interface SearchOptions {
  limit?: number
  /** Restrict results to one kind; «all» searches everything. */
  kind?: SearchKind | 'all'
}

export interface SearchOutcome {
  total: number
  counts: SearchCounts
  results: SearchResult[]
}

function emptyCounts(): SearchCounts {
  return { post: 0, experience: 0, concept: 0, playbook: 0, architecture: 0, observer: 0, page: 0, tool: 0 }
}

/** Strips the most common Markdown syntax to get readable body text. */
export function toPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}[-*+]\s+/gm, '')
    .replace(/^\s{0,3}\d+[.)]\s+/gm, '')
    .replace(/[*_~`|]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim()
}

function buildIndex(): IndexedItem[] {
  const items: Array<Omit<IndexedItem, 'titleNorm' | 'summaryNorm' | 'tagsNorm' | 'plainNorm'>> = []

  for (const item of collectPublications()) {
    if (!item.discovery.search) continue
    const { kind, title, summary, href, tags } = item
    items.push({ kind, title, summary, href, tags, snippet: '', date: item.date.getTime(),
      plain: toPlainText(item.readSearchBody()) })
  }

  for (const page of discoveryPages) {
    if (!page.search || !('kind' in page) || !page.kind) continue
    items.push({
      kind: page.kind, title: page.title, summary: page.summary, href: page.href,
      tags: [], snippet: '', date: 0, plain: ''
    })
  }

  return items.map((item) => ({
    ...item,
    titleNorm: normalizePersian(item.title),
    summaryNorm: normalizePersian(item.summary),
    tagsNorm: item.tags.map(normalizePersian),
    plainNorm: normalizePersian(item.plain)
  }))
}

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0
  let count = 0
  let from = 0
  for (;;) {
    const at = haystack.indexOf(needle, from)
    if (at === -1) break
    count += 1
    from = at + needle.length
  }
  return count
}

function makeSnippet(plain: string, plainNorm: string, terms: string[]): string {
  for (const term of terms) {
    const at = plainNorm.indexOf(term)
    if (at === -1) continue
    // Normalisation keeps indices aligned for the transformations that matter
    // in body text (ZWNJ becomes a space, Arabic letters map to Persian ones).
    const start = Math.max(0, Math.min(at, plain.length) - 60)
    const end = Math.min(plain.length, start + 170)
    const slice = plain.slice(start, end).replace(/\s+/g, ' ').trim()
    return `${start > 0 ? '…' : ''}${slice}${end < plain.length ? '…' : ''}`
  }
  return ''
}

/**
 * Fuzzy-free full-text search over every section. Matching is AND across the
 * whitespace-separated terms, ranked by title > tags > summary > body.
 */
export function searchContent(query: string, options: SearchOptions = {}): SearchOutcome {
  const limit = options.limit && options.limit > 0 ? Math.min(Math.floor(options.limit), 50) : 20
  const kind =
    options.kind && options.kind !== 'all' && searchKinds.includes(options.kind)
      ? options.kind
      : 'all'

  const normalized = normalizePersian(query)
  if (!normalized) return { total: 0, counts: emptyCounts(), results: [] }

  const terms = normalized.split(' ').filter(Boolean)
  const scored: Array<{ item: IndexedItem; score: number }> = []

  for (const item of buildIndex()) {
    let score = 0
    let matchedAll = true

    for (const term of terms) {
      let termScore = 0
      if (item.titleNorm.includes(term)) termScore += 8
      if (item.tagsNorm.some((tag) => tag.includes(term))) termScore += 4
      if (item.summaryNorm.includes(term)) termScore += 3
      termScore += Math.min(countOccurrences(item.plainNorm, term), 5)
      if (termScore === 0) {
        matchedAll = false
        break
      }
      score += termScore
    }

    if (matchedAll) scored.push({ item, score })
  }

  scored.sort((a, b) => b.score - a.score || b.item.date - a.item.date)

  const counts = emptyCounts()
  for (const { item } of scored) counts[item.kind] += 1

  const total = kind === 'all' ? scored.length : counts[kind]
  const results: SearchResult[] = scored
    .filter(({ item }) => kind === 'all' || item.kind === kind)
    .slice(0, limit)
    .map(({ item }) => ({
      kind: item.kind,
      title: item.title,
      summary: item.summary,
      href: item.href,
      tags: item.tags,
      snippet: makeSnippet(item.plain, item.plainNorm, terms)
    }))

  return { total, counts, results }
}
