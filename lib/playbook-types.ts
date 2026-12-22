// Client-safe playbook vocabulary.

export type PlaybookCategory = 'framework' | 'runbook' | 'process'

export const categoryLabels: Record<PlaybookCategory, string> = {
  framework: 'چارچوب',
  runbook: 'ران‌بوک',
  process: 'فرآیند'
}

export type PlaybookStatus = 'evolving' | 'stable' | 'parked'

export const statusLabels: Record<PlaybookStatus, string> = {
  evolving: 'در حال شکل‌گیری',
  stable: 'جا افتاده',
  parked: 'کنار گذاشته'
}

export interface PlaybookImage {
  src: string
  title: string
  meta?: string
  caption?: string
  credit?: string
  creditUrl?: string
}
