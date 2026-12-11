import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { getPost, getPostSlugs, type PostMeta } from '@/lib/posts'
import { mediaLabels, type ConceptMedia } from '@/lib/concept-types'

export { mediaLabels, type ConceptMedia }

const conceptsDir = path.join(process.cwd(), 'content', 'concepts')

export interface ConceptMeta {
  slug: string
  title: string
  summary: string
  date: Date
  tags: string[]
  image?: string
  imageAlt?: string
  audio?: string
  audioTitle?: string
  media: ConceptMedia
  draft: boolean
}

export interface Concept extends ConceptMeta {
  content: string
}

function resolveMedia(image?: string, audio?: string): ConceptMedia {
  if (image && audio) return 'mixed'
  if (audio) return 'audio'
  if (image) return 'image'
  return 'text'
}

function readConceptFile(filename: string): Concept {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(conceptsDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const image = typeof data.image === 'string' ? data.image : undefined
  const audio = typeof data.audio === 'string' ? data.audio : undefined

  return {
    slug,
    title: typeof data.title === 'string' ? data.title : slug,
    summary: typeof data.summary === 'string' ? data.summary : '',
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image,
    imageAlt: typeof data.imageAlt === 'string' ? data.imageAlt : undefined,
    audio,
    audioTitle: typeof data.audioTitle === 'string' ? data.audioTitle : undefined,
    media: resolveMedia(image, audio),
    draft: data.draft === true,
    content
  }
}

function listFiles(): string[] {
  if (!fs.existsSync(conceptsDir)) return []
  return fs
    .readdirSync(conceptsDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

function readAll(): Concept[] {
  return listFiles()
    .map(readConceptFile)
    .filter((concept) => !concept.draft)
    .sort((a, b) => a.title.localeCompare(b.title, 'fa'))
}

export function getAllConcepts(): ConceptMeta[] {
  return readAll().map(({ content: _content, ...meta }) => meta)
}

export function getConcept(slug: string): Concept | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(conceptsDir, name)))
  if (!filename) return null
  const concept = readConceptFile(filename)
  return concept.draft ? null : concept
}

export function getConceptSlugs(): string[] {
  return readAll().map((concept) => concept.slug)
}

/** Matches the term as a whole word, so «مرز» does not match «مرزی». */
function termPattern(term: string): RegExp {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}([^\\p{L}\\p{N}]|$)`, 'u')
}

/** Posts that use this concept, newest first. */
export function getPostsMentioningConcept(concept: ConceptMeta, limit = 6): PostMeta[] {
  const pattern = termPattern(concept.title)

  return getPostSlugs()
    .map((slug) => getPost(slug))
    .filter((post): post is NonNullable<typeof post> => post !== null)
    .filter((post) => pattern.test(post.title) || pattern.test(post.content))
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, limit)
    .map(({ content: _content, ...meta }) => meta)
}

/** Concepts that appear inside a post body — used for cross-links. */
export function getConceptsInText(text: string): ConceptMeta[] {
  return getAllConcepts().filter((concept) => termPattern(concept.title).test(text))
}
