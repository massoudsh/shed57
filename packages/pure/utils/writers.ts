/**
 * Writer / author helpers for Shed57 content collections.
 * Authors live in src/content/authors/; blog posts reference them by slug.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content'

export type AuthorEntry = CollectionEntry<'authors'>

export async function getAllWriters(): Promise<AuthorEntry[]> {
  const writers = await getCollection('authors')
  return writers.sort((a, b) => {
    const roleRank = (role: string) => (role === 'founder' ? 0 : 1)
    const byRole = roleRank(a.data.role) - roleRank(b.data.role)
    if (byRole !== 0) return byRole
    return a.data.name.localeCompare(b.data.name)
  })
}

export async function getWriter(slug: string): Promise<AuthorEntry | undefined> {
  return getEntry('authors', slug)
}

export function writerDisplayName(writer: AuthorEntry | undefined, lang: 'fa' | 'en' = 'fa'): string {
  if (!writer) return lang === 'fa' ? 'سوله ۵۷' : 'Shed 57'
  if (lang === 'fa' && writer.data.nameFa) return writer.data.nameFa
  return writer.data.name
}
