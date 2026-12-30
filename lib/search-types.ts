// Client-safe search vocabulary — no Node imports, so browser components can
// use these without pulling `fs` into the bundle.

export type SearchKind = 'post' | 'experience' | 'concept' | 'playbook' | 'architecture' | 'observer' | 'page' | 'tool'

/** Accent tone shared by badges, cards and section markers. */
export type Tone = 'violet' | 'orchid' | 'mint' | 'peach'

export const searchKinds: SearchKind[] = [
  'post',
  'experience',
  'concept',
  'playbook',
  'architecture',
  'observer',
  'page',
  'tool'
]

export const searchKindLabels: Record<SearchKind, string> = {
  post: 'نوشته',
  concept: 'مفهوم',
  experience: 'تجربه',
  playbook: 'دفترچه',
  architecture: 'معماری',
  observer: 'ناظر',
  page: 'صفحه',
  tool: 'ابزار'
}

export const searchKindTones: Record<SearchKind, Tone> = {
  post: 'violet',
  concept: 'orchid',
  experience: 'peach',
  playbook: 'mint',
  architecture: 'peach',
  observer: 'mint',
  page: 'violet',
  tool: 'orchid'
}

export interface SearchResult {
  kind: SearchKind
  title: string
  summary: string
  href: string
  tags: string[]
  snippet: string
}

export type SearchCounts = Record<SearchKind, number>

export interface SearchResponse {
  query: string
  kind: SearchKind | 'all'
  /** Matches for the active kind (or every kind when kind is «all»). */
  total: number
  /** Matches per kind for this query, regardless of the active filter. */
  counts: SearchCounts
  results: SearchResult[]
}
