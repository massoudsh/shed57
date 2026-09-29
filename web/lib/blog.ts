import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const blogDir = path.join(process.cwd(), '..', 'src', 'content', 'blog')

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  language: z.string().optional(),
  draft: z.boolean().default(false),
  comment: z.boolean().default(true)
})

export type BlogPostMeta = z.infer<typeof postSchema> & {
  slug: string
}

export type BlogPost = BlogPostMeta & {
  content: string
}

function listMarkdownFiles(): string[] {
  if (!fs.existsSync(blogDir)) return []
  return fs
    .readdirSync(blogDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

export function getAllPosts(includeDrafts = false): BlogPostMeta[] {
  return listMarkdownFiles()
    .map((filename) => {
      const slug = filename.replace(/\.(md|mdx)$/, '')
      const raw = fs.readFileSync(path.join(blogDir, filename), 'utf8')
      const { data } = matter(raw)
      const parsed = postSchema.parse(data)
      if (parsed.draft && !includeDrafts) return null
      return { ...parsed, slug }
    })
    .filter((post): post is BlogPostMeta => post !== null)
    .sort((a, b) => b.publishDate.getTime() - a.publishDate.getTime())
}

export function getPostBySlug(slug: string): BlogPost | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(blogDir, name)))
  if (!filename) return null

  const raw = fs.readFileSync(path.join(blogDir, filename), 'utf8')
  const { data, content } = matter(raw)
  const parsed = postSchema.parse(data)
  if (parsed.draft) return null

  return { ...parsed, slug, content }
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug)
}

export function formatPostDate(date: Date, lang: 'fa' | 'en'): string {
  const locale = lang === 'fa' ? 'fa-IR' : 'en-US'
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date)
}
