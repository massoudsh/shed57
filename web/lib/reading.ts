import type { BlogPostMeta } from '@/lib/blog-shared'

const WORDS_PER_MINUTE = 200

export interface Heading {
  id: string
  text: string
  level: 2 | 3
}

/** Persian-friendly slug: keeps letters/digits, collapses everything else to dashes. */
export function slugifyHeading(text: string): string {
  const normalized = text
    .replace(/[ً-ٰٟ]/g, '') // Arabic diacritics
    .replace(/‌/g, '-') // ZWNJ
    .replace(/[«»"'“”‘’()\[\]{}،؛:.,!?؟…/\\|<>+=*_~`@#$%^&]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return normalized || 'section'
}

export function countWords(content: string): number {
  const stripped = content
    .replace(/<[^>]*>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`\-[\]()|]/g, ' ')
  return stripped.split(/\s+/).filter(Boolean).length
}

export function readingTimeMinutes(content: string): number {
  return Math.max(1, Math.round(countWords(content) / WORDS_PER_MINUTE))
}

export function formatReadingTime(minutes: number, lang: 'fa' | 'en' = 'fa'): string {
  if (lang === 'fa') {
    const faDigits = String(minutes).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
    return `${faDigits} دقیقه مطالعه`
  }
  return `${minutes} min read`
}

/** Pull h2/h3 headings out of markdown for a table of contents. */
export function extractHeadings(markdown: string, max = 12): Heading[] {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, '')
  const headings: Heading[] = []
  const seen = new Set<string>()

  for (const line of withoutCode.split('\n')) {
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (!match) continue
    const level = match[1].length === 2 ? 2 : 3
    // Flatten inline markdown the way the renderer sees it: [text](url) -> text,
    // then drop emphasis markers. Keeps TOC ids identical to rendered ids.
    const text = match[2]
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*_`~]/g, '')
      .trim()
    if (!text) continue

    // Must match the ids MarkdownContent renders, so skip repeats instead of
    // inventing suffixed anchors that point nowhere.
    const id = slugifyHeading(text)
    if (seen.has(id)) continue
    seen.add(id)

    headings.push({ id, text, level })
    if (headings.length >= max) break
  }

  return headings
}

/** Rank other posts by shared tags, then recency. Falls back to latest posts. */
export function rankRelatedPosts(
  current: BlogPostMeta,
  posts: BlogPostMeta[],
  limit = 3
): BlogPostMeta[] {
  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()))
  const authorSlug = current.author ?? 'massoud'

  return posts
    .filter((post) => post.slug !== current.slug)
    .map((post) => {
      const shared = post.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length
      const sameAuthor = (post.author ?? 'massoud') === authorSlug ? 1 : 0
      return { post, score: shared * 2 + sameAuthor }
    })
    .sort(
      (a, b) =>
        b.score - a.score || b.post.publishDate.getTime() - a.post.publishDate.getTime()
    )
    .slice(0, limit)
    .map((entry) => entry.post)
}
