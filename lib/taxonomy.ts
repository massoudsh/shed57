// Client-safe content vocabulary — no Node imports, so browser components can
// use these without pulling `fs` into the bundle.

/** Accent tone shared by badges, cards and section markers. */
export type Tone = 'violet' | 'orchid' | 'mint' | 'peach'

/** Kinds of content that can appear as a publication or a standalone page. */
export type ContentKind = 'post' | 'experience' | 'concept' | 'playbook' | 'architecture' | 'page' | 'tool'

export const contentKindLabels: Record<ContentKind, string> = {
  post: 'نوشته',
  concept: 'مفهوم',
  experience: 'تجربه',
  playbook: 'دفترچه',
  architecture: 'معماری',
  page: 'صفحه',
  tool: 'ابزار'
}
