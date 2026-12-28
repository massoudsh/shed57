import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const postsDir = path.join(process.cwd(), 'content', 'posts')

export interface PostMeta {
  slug: string
  title: string
  description: string
  date: Date
  tags: string[]
  readingMinutes: number
  draft: boolean
  /** Optional display typeface for the article itself, e.g. 'nastaliq' for poetry. */
  displayFont?: string
}

export interface Post extends PostMeta {
  content: string
}

const WORDS_PER_MINUTE = 200

function readingTime(content: string): number {
  const plain = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[#>*_`~\-[\]()|]/g, ' ')
  const words = plain.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

function readPostFile(filename: string): Post | null {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(postsDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const title = typeof data.title === 'string' ? data.title : slug
  const description = typeof data.description === 'string' ? data.description : ''
  const date = data.date ? new Date(data.date) : new Date(0)
  const tags = Array.isArray(data.tags) ? data.tags.map(String) : []
  const draft = data.draft === true
  const displayFont =
    typeof data.displayFont === 'string' && data.displayFont.trim()
      ? data.displayFont.trim()
      : undefined

  return {
    slug,
    title,
    description,
    date,
    tags,
    readingMinutes: readingTime(content),
    draft,
    displayFont,
    content
  }
}

function listFiles(): string[] {
  if (!fs.existsSync(postsDir)) return []
  return fs
    .readdirSync(postsDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

export function getAllPosts(): PostMeta[] {
  return listFiles()
    .map(readPostFile)
    .filter((post): post is Post => post !== null && !post.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .map(({ content: _content, ...meta }) => meta)
}

export function getPost(slug: string): Post | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(postsDir, name)))
  if (!filename) return null
  const post = readPostFile(filename)
  if (!post || post.draft) return null
  return post
}

export function getPostSlugs(): string[] {
  return listFiles()
    .map(readPostFile)
    .filter((post): post is Post => post !== null && !post.draft)
    .map((post) => post.slug)
}

/** Neighbouring posts in reverse-chronological order (newest first). */
export function getAdjacentPosts(slug: string): {
  newer: PostMeta | null
  older: PostMeta | null
} {
  const posts = getAllPosts()
  const index = posts.findIndex((post) => post.slug === slug)
  if (index === -1) return { newer: null, older: null }
  return {
    newer: posts[index - 1] ?? null,
    older: posts[index + 1] ?? null
  }
}

export { formatDate, formatReadingTime } from '@/lib/format'
