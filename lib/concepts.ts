import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { getPost, getPostSlugs, type PostMeta } from '@/lib/posts'
import { detectMedia } from '@/lib/media-types'
import { mediaLabels, type ConceptMedia, type ConceptStoryBeat } from '@/lib/concept-types'

export { mediaLabels, type ConceptMedia, type ConceptStoryBeat }

const conceptsDir = path.join(process.cwd(), 'content', 'concepts')

export interface ConceptImage {
  src: string
  title: string
  meta?: string
  caption?: string
  credit?: string
  creditUrl?: string
}

export interface ConceptMeta {
  slug: string
  title: string
  summary: string
  /** Quoted one-line hook; falls back to `summary` in the page header. */
  hook?: string
  date: Date
  tags: string[]
  image?: string
  imageAlt?: string
  /** Listing/OG image: the explicit image or the first gallery frame. */
  cover?: string
  coverAlt?: string
  audio?: string
  audioTitle?: string
  media: ConceptMedia
  galleryTitle?: string
  galleryCount: number
  /** Short narrative shown as a stepped story on the concept page. */
  storyKicker?: string
  storyTitle?: string
  storyCount: number
  draft: boolean
}

export interface Concept extends ConceptMeta {
  content: string
  gallery: ConceptImage[]
  story: ConceptStoryBeat[]
}

function resolveMedia(
  image: string | undefined,
  audio: string | undefined,
  galleryCount: number
): ConceptMedia {
  const media = detectMedia({ image, audio, gallery: galleryCount })
  return media === 'video' ? 'mixed' : media
}

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function parseGallery(value: unknown): ConceptImage[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry): ConceptImage | null => {
      if (!entry || typeof entry !== 'object') return null
      const record = entry as Record<string, unknown>
      const src = str(record.src)
      const title = str(record.title)
      if (!src || !title) return null
      return {
        src,
        title,
        meta: str(record.meta),
        caption: str(record.caption),
        credit: str(record.credit),
        creditUrl: str(record.creditUrl)
      }
    })
    .filter((image): image is ConceptImage => image !== null)
}

function parseStory(value: unknown): ConceptStoryBeat[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry): ConceptStoryBeat | null => {
      if (!entry || typeof entry !== 'object') return null
      const record = entry as Record<string, unknown>
      const title = str(record.title)
      const text = str(record.text)
      if (!title || !text) return null
      return { title, text }
    })
    .filter((beat): beat is ConceptStoryBeat => beat !== null)
}

function readConceptFile(filename: string): Concept {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(conceptsDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const title = typeof data.title === 'string' ? data.title : slug
  const image = typeof data.image === 'string' ? data.image : undefined
  const imageAlt = typeof data.imageAlt === 'string' ? data.imageAlt : undefined
  const audio = typeof data.audio === 'string' ? data.audio : undefined
  const gallery = parseGallery(data.gallery)
  const firstFrame = gallery[0]
  const story = parseStory(data.story)

  return {
    slug,
    title,
    summary: typeof data.summary === 'string' ? data.summary : '',
    hook: str(data.hook),
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image,
    imageAlt,
    cover: image ?? firstFrame?.src,
    coverAlt: image ? (imageAlt ?? title) : firstFrame?.title,
    audio,
    audioTitle: typeof data.audioTitle === 'string' ? data.audioTitle : undefined,
    media: resolveMedia(image, audio, gallery.length),
    galleryTitle: str(data.galleryTitle),
    galleryCount: gallery.length,
    storyKicker: str(data.storyKicker),
    storyTitle: str(data.storyTitle),
    storyCount: story.length,
    draft: data.draft === true,
    content,
    gallery,
    story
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
  return readAll().map(({ content: _content, gallery: _gallery, story: _story, ...meta }) => meta)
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
