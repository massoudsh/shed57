// Client-safe: no Node imports, so browser components can use these without
// pulling `fs` into the bundle.

export type MediaKind = 'text' | 'image' | 'audio' | 'video' | 'mixed'

export const mediaKindLabels: Record<MediaKind, string> = {
  text: 'متن',
  image: 'تصویر',
  audio: 'صدا',
  video: 'ویدیو',
  mixed: 'چندرسانه‌ای'
}

export function detectMedia(parts: {
  image?: string
  audio?: string
  video?: string
  /** Number of images in a gallery; a gallery counts as an image source. */
  gallery?: number
}): MediaKind {
  const hasImage = Boolean(parts.image || (parts.gallery ?? 0) > 0)
  const count = [hasImage, Boolean(parts.audio), Boolean(parts.video)].filter(Boolean).length
  if (count > 1) return 'mixed'
  if (parts.video) return 'video'
  if (parts.audio) return 'audio'
  if (hasImage) return 'image'
  return 'text'
}
