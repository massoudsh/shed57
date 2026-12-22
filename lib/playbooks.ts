import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { PlaybookCategory, PlaybookStatus } from '@/lib/playbook-types'

const playbooksDir = path.join(process.cwd(), 'content', 'playbook')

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
  image?: string
  imageAlt?: string
  stepCount: number
  draft: boolean
}

export interface Playbook extends PlaybookMeta {
  content: string
  steps: PlaybookStep[]
}

const categories: PlaybookCategory[] = ['framework', 'runbook', 'process']
const statuses: PlaybookStatus[] = ['evolving', 'stable', 'parked']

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

function readPlaybookFile(filename: string): Playbook {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(playbooksDir, filename), 'utf8')
  const { data, content } = matter(raw)

  const steps = parseSteps(data.steps)

  return {
    slug,
    title: str(data.title) ?? slug,
    summary: str(data.summary) ?? '',
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    category: pickCategory(data.category),
    status: pickStatus(data.status),
    duration: str(data.duration),
    image: str(data.image),
    imageAlt: str(data.imageAlt),
    stepCount: steps.length,
    draft: data.draft === true,
    content,
    steps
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
  return readAll().map(({ content: _content, steps: _steps, ...meta }) => meta)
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
