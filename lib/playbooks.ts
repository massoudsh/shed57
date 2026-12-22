import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { PlaybookCategory, PlaybookImage, PlaybookStatus } from '@/lib/playbook-types'

const playbooksDir = path.join(process.cwd(), 'content', 'playbook')

/** Placeholder in a markdown body where the image gallery is rendered. */
export const GALLERY_MARKER = /<!--\s*gallery\s*-->/i

export interface PlaybookStep {
  title: string
  detail?: string
}

export interface PlaybookMeta {
  slug: string
  title: string
  summary: string
  date: Date
  tags: string[]
  category: PlaybookCategory
  status: PlaybookStatus
  /** Estimated time to learn or run, e.g. «۱۸ ساعت». */
  duration?: string
  /** Singular noun for numbered items, e.g. «قدم», «ایستگاه» or «مفهوم». */
  stepLabel: string
  image?: string
  imageAlt?: string
  imageCredit?: string
  imageCreditUrl?: string
  galleryTitle?: string
  galleryCount: number
  stepCount: number
  draft: boolean
}

export interface Playbook extends PlaybookMeta {
  content: string
  steps: PlaybookStep[]
  gallery: PlaybookImage[]
}

const categories: PlaybookCategory[] = ['framework', 'runbook', 'process']
const statuses: PlaybookStatus[] = ['evolving', 'stable', 'parked']
const DEFAULT_STEP_LABEL = 'قدم'

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function pickCategory(value: unknown): PlaybookCategory {
  return categories.includes(value as PlaybookCategory) ? (value as PlaybookCategory) : 'process'
}

function pickStatus(value: unknown): PlaybookStatus {
  return statuses.includes(value as PlaybookStatus) ? (value as PlaybookStatus) : 'evolving'
}

function parseSteps(value: unknown): PlaybookStep[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry) => {
      if (typeof entry === 'string') return { title: entry }
      if (entry && typeof entry === 'object') {
        const record = entry as Record<string, unknown>
        const title = str(record.title)
        if (!title) return null
        return { title, detail: str(record.detail) }
      }
      return null
    })
    .filter((step): step is PlaybookStep => step !== null)
}

function parseGallery(value: unknown): PlaybookImage[] {
  if (!Array.isArray(value)) return []
  return value
    .map((entry): PlaybookImage | null => {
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
    .filter((image): image is PlaybookImage => image !== null)
}

function readPlaybookFile(filename: string): Playbook {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(playbooksDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const steps = parseSteps(data.steps)
  const gallery = parseGallery(data.gallery)

  return {
    slug,
    title: str(data.title) ?? slug,
    summary: str(data.summary) ?? '',
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: pickCategory(data.category),
    status: pickStatus(data.status),
    duration: str(data.duration),
    stepLabel: str(data.stepLabel) ?? DEFAULT_STEP_LABEL,
    image: str(data.image),
    imageAlt: str(data.imageAlt),
    imageCredit: str(data.imageCredit),
    imageCreditUrl: str(data.imageCreditUrl),
    galleryTitle: str(data.galleryTitle),
    galleryCount: gallery.length,
    stepCount: steps.length,
    draft: data.draft === true,
    content,
    steps,
    gallery
  }
}

function listFiles(): string[] {
  if (!fs.existsSync(playbooksDir)) return []
  return fs
    .readdirSync(playbooksDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

function readAll(): Playbook[] {
  return listFiles()
    .map(readPlaybookFile)
    .filter((playbook) => !playbook.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export function getAllPlaybooks(): PlaybookMeta[] {
  return readAll().map(
    ({ content: _content, steps: _steps, gallery: _gallery, ...meta }) => meta
  )
}

export function getPlaybook(slug: string): Playbook | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(playbooksDir, name)))
  if (!filename) return null
  const playbook = readPlaybookFile(filename)
  return playbook.draft ? null : playbook
}

export function getPlaybookSlugs(): string[] {
  return readAll().map((playbook) => playbook.slug)
}
