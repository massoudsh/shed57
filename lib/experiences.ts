import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { detectMedia, type MediaKind } from '@/lib/media-types'

const experiencesDir = path.join(process.cwd(), 'content', 'experiences')

export interface ExperienceImage {
  src: string
  title: string
  meta?: string
  caption?: string
  credit?: string
  creditUrl?: string
}

export interface ExperienceMeta {
  slug: string
  title: string
  summary: string
  date: Date
  tags: string[]
  /** Optional human label such as «سفر» or «کار». */
  kind?: string
  image?: string
  imageAlt?: string
  /** Listing/OG image: the explicit image or the first gallery frame. */
  cover?: string
  coverAlt?: string
  audio?: string
  audioTitle?: string
  video?: string
  link?: string
  linkLabel?: string
  media: MediaKind
  galleryTitle?: string
  galleryCount: number
  draft: boolean
}

export interface Experience extends ExperienceMeta {
  content: string
  gallery: ExperienceImage[]
}

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function parseGallery(value: unknown): ExperienceImage[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry): ExperienceImage | null => {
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
    .filter((image): image is ExperienceImage => image !== null)
}

function readExperienceFile(filename: string): Experience {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(experiencesDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const title = str(data.title) ?? slug
  const image = str(data.image)
  const imageAlt = str(data.imageAlt)
  const audio = str(data.audio)
  const video = str(data.video)
  const gallery = parseGallery(data.gallery)
  const firstFrame = gallery[0]

  return {
    slug,
    title,
    summary: str(data.summary) ?? '',
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    kind: str(data.kind),
    image,
    imageAlt,
    cover: image ?? firstFrame?.src,
    coverAlt: image ? (imageAlt ?? title) : firstFrame?.title,
    audio,
    audioTitle: str(data.audioTitle),
    video,
    link: str(data.link),
    linkLabel: str(data.linkLabel),
    media: detectMedia({ image, audio, video, gallery: gallery.length }),
    galleryTitle: str(data.galleryTitle),
    galleryCount: gallery.length,
    draft: data.draft === true,
    content,
    gallery
  }
}

function listFiles(): string[] {
  if (!fs.existsSync(experiencesDir)) return []
  return fs
    .readdirSync(experiencesDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

function readAll(): Experience[] {
  return listFiles()
    .map(readExperienceFile)
    .filter((experience) => !experience.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export function getAllExperiences(): ExperienceMeta[] {
  return readAll().map(({ content: _content, gallery: _gallery, ...meta }) => meta)
}

export function getExperience(slug: string): Experience | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(experiencesDir, name)))
  if (!filename) return null
  const experience = readExperienceFile(filename)
  return experience.draft ? null : experience
}

export function getExperienceSlugs(): string[] {
  return readAll().map((experience) => experience.slug)
}
