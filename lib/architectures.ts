import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { ArchitectureCategory, ArchitectureImage } from '@/lib/architecture-types'

const architecturesDir = path.join(process.cwd(), 'content', 'architecture')

/** Placeholder in a markdown body where the image gallery is rendered. */
export const GALLERY_MARKER = /<!--\s*gallery\s*-->/i

export interface ArchitectureMeta {
  slug: string
  title: string
  summary: string
  date: Date
  tags: string[]
  category: ArchitectureCategory
  /** Estimated reading time, e.g. «حدود ۱۲ دقیقه». */
  duration?: string
  image?: string
  imageAlt?: string
  imageCredit?: string
  imageCreditUrl?: string
  galleryTitle?: string
  galleryCount: number
  /** When true the page shows only images and infographics, without written content. */
  mediaOnly: boolean
  draft: boolean
}

export interface Architecture extends ArchitectureMeta {
  content: string
  gallery: ArchitectureImage[]
}

const categories: ArchitectureCategory[] = ['style', 'interior']

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function pickCategory(value: unknown): ArchitectureCategory {
  return categories.includes(value as ArchitectureCategory)
    ? (value as ArchitectureCategory)
    : 'style'
}

function parseGallery(value: unknown): ArchitectureImage[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry): ArchitectureImage | null => {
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
    .filter((image): image is ArchitectureImage => image !== null)
}

function readArchitectureFile(filename: string): Architecture {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(architecturesDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const gallery = parseGallery(data.gallery)

  return {
    slug,
    title: str(data.title) ?? slug,
    summary: str(data.summary) ?? '',
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: pickCategory(data.category),
    duration: str(data.duration),
    image: str(data.image),
    imageAlt: str(data.imageAlt),
    imageCredit: str(data.imageCredit),
    imageCreditUrl: str(data.imageCreditUrl),
    galleryTitle: str(data.galleryTitle),
    galleryCount: gallery.length,
    mediaOnly: data.mediaOnly === true,
    draft: data.draft === true,
    content,
    gallery
  }
}

/** Images embedded in a markdown body, in document order. */
export function extractMarkdownImages(markdown: string): { src: string; alt: string }[] {
  const images: { src: string; alt: string }[] = []
  const pattern = /!\[([^\]]*)\]\(\s*(\S+?)(?:\s+["'][^"']*["'])?\s*\)/g
  let match: RegExpExecArray | null
  while ((match = pattern.exec(markdown)) !== null) {
    images.push({ src: match[2], alt: match[1] })
  }
  return images
}

function listFiles(): string[] {
  if (!fs.existsSync(architecturesDir)) return []
  return fs
    .readdirSync(architecturesDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

function readAll(): Architecture[] {
  return listFiles()
    .map(readArchitectureFile)
    .filter((architecture) => !architecture.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export function getAllArchitectures(): ArchitectureMeta[] {
  return readAll().map(({ content: _content, gallery: _gallery, ...meta }) => meta)
}

export function getArchitecture(slug: string): Architecture | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(architecturesDir, name)))
  if (!filename) return null
  const architecture = readArchitectureFile(filename)
  return architecture.draft ? null : architecture
}

export function getArchitectureSlugs(): string[] {
  return readAll().map((architecture) => architecture.slug)
}
