// Client-safe: no Node imports here, so browser components can use these types
// and labels without pulling `fs` into the bundle.

export type ConceptMedia = 'text' | 'image' | 'audio' | 'mixed'

export const mediaLabels: Record<ConceptMedia, string> = {
  text: 'متن',
  image: 'تصویر',
  audio: 'صدا',
  mixed: 'تصویر و صدا'
}

/** One beat of a concept's short narrative, shown as a stepped story. */
export interface ConceptStoryBeat {
  title: string
  text: string
}
