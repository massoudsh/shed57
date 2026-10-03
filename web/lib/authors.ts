import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const authorsDir = path.join(process.cwd(), '..', 'src', 'content', 'authors')

const authorSchema = z.object({
  name: z.string(),
  nameFa: z.string().optional(),
  pronouns: z.string().optional(),
  role: z.enum(['founder', 'writer']),
  bio: z.string().optional(),
  bioFa: z.string().optional(),
  avatar: z.string().optional(),
  links: z
    .array(
      z.object({
        label: z.string(),
        href: z.string()
      })
    )
    .default([])
})

export type Author = z.infer<typeof authorSchema> & {
  slug: string
  body: string
}

function listAuthorFiles(): string[] {
  if (!fs.existsSync(authorsDir)) return []
  return fs.readdirSync(authorsDir).filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

export function getAllAuthors(): Author[] {
  return listAuthorFiles()
    .map((filename) => {
      const slug = filename.replace(/\.(md|mdx)$/, '')
      const raw = fs.readFileSync(path.join(authorsDir, filename), 'utf8')
      const { data, content } = matter(raw)
      const parsed = authorSchema.parse(data)
      return { ...parsed, slug, body: content.trim() }
    })
    .sort((a, b) => {
      const roleRank = (role: string) => (role === 'founder' ? 0 : 1)
      const byRole = roleRank(a.role) - roleRank(b.role)
      if (byRole !== 0) return byRole
      return a.name.localeCompare(b.name)
    })
}

export function getAuthorBySlug(slug: string): Author | null {
  return getAllAuthors().find((author) => author.slug === slug) ?? null
}

export function authorDisplayName(author: Author | null | undefined, lang: 'fa' | 'en' = 'fa'): string {
  if (!author) return lang === 'fa' ? 'سوله ۵۷' : 'Shed 57'
  if (lang === 'fa' && author.nameFa) return author.nameFa
  return author.name
}
