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

export function detectMedia(parts: { image?: string; audio?: string; video?: string }): MediaKind {
  const count = [parts.image, parts.audio, parts.video].filter(Boolean).length
  if (count > 1) return 'mixed'
  if (parts.video) return 'video'
  if (parts.audio) return 'audio'
  if (parts.image) return 'image'
  return 'text'
}
