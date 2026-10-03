import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import {
  formatPostDate,
  paginatePosts,
  postSchema,
  type BlogPost,
  type BlogPostMeta
} from '@/lib/blog-shared'

export type { BlogPost, BlogPostMeta }
export { formatPostDate, paginatePosts }

const blogDir = path.join(process.cwd(), '..', 'src', 'content', 'blog')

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

export function getUniqueTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      const key = tag.toLowerCase()
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export function getPostsByTag(tag: string): BlogPostMeta[] {
  const needle = tag.toLowerCase()
  return getAllPosts().filter((post) => post.tags.some((t) => t.toLowerCase() === needle))
}

export function getPostsByAuthor(authorSlug: string): BlogPostMeta[] {
  return getAllPosts().filter((post) => (post.author || 'massoud') === authorSlug)
}

export function searchPosts(query: string): BlogPostMeta[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return getAllPosts().filter(
    (post) =>
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      getPostBySlug(post.slug)?.content.toLowerCase().includes(q)
  )
}
