import { z } from 'zod'

export const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default('massoud'),
  tags: z.array(z.string()).default([]),
  language: z.string().optional(),
  draft: z.boolean().default(false),
  comment: z.boolean().default(true),
  /** Attached at read time from the post body, never authored in frontmatter. */
  readingMinutes: z.number().int().positive().optional()
})

export type BlogPostMeta = z.infer<typeof postSchema> & {
  slug: string
}

export type BlogPost = BlogPostMeta & {
  content: string
}

export function formatPostDate(date: Date, lang: 'fa' | 'en'): string {
  const locale = lang === 'fa' ? 'fa-IR' : 'en-US'
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date)
}

export function paginatePosts<T>(items: T[], page: number, pageSize: number) {
  const total = items.length
  const start = (page - 1) * pageSize
  return {
    items: items.slice(start, start + pageSize),
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize))
    }
  }
}
