// Client-safe architecture vocabulary.

export type ArchitectureCategory = 'style' | 'interior'

export const architectureCategoryLabels: Record<ArchitectureCategory, string> = {
  style: 'سبک معماری',
  interior: 'فضای داخلی'
}

export interface ArchitectureImage {
  src: string
  title: string
  meta?: string
  caption?: string
  credit?: string
  creditUrl?: string
}
