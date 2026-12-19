// Client-safe search vocabulary — no Node imports, so browser components can
// use these without pulling `fs` into the bundle.

export type SearchKind = 'post' | 'concept' | 'experience' | 'playbook'

export const searchKindLabels: Record<SearchKind, string> = {
  post: 'نوشته',
  concept: 'مفهوم',
  experience: 'تجربه',
  playbook: 'پلی‌بوک'
}

export const searchKindTones: Record<SearchKind, 'violet' | 'cyan' | 'fuchsia'> = {
  post: 'cyan',
  concept: 'cyan',
  experience: 'fuchsia',
  playbook: 'violet'
}

export interface SearchResult {
  kind: SearchKind
  title: string
  summary: string
  href: string
  tags: string[]
  snippet: string
}

export interface SearchResponse {
  query: string
  total: number
  results: SearchResult[]
}
