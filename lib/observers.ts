// Observer observations — a small file-backed log inspired by the Observers of
// Fringe: pale, bald, suit-wearing watchers who only step in when the timeline
// is about to diverge. Each entry is one observation written from their
// perspective: flat, calm, slightly detached, then quietly ominous.
//
// Entries live in `content/observers/<slug>.md`.

import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const observersDir = path.join(process.cwd(), 'content', 'observers')

export interface ObserverEntry {
  slug: string
  /** Observer name, e.g. «سپتامبر» (Fringe's observers are named after months). */
  observer: string
  title: string
  summary: string
  /** One-line observation / pull-quote from the observer. */
  quote?: string
  /** Source system or timeline the observation belongs to. */
  system?: string
  date: Date
  tags: string[]
  /** Observation prose (paragraphs, split on blank lines). */
  body: string[]
  draft: boolean
}

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function splitParagraphs(content: string): string[] {
  return content
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
}

function readObserverFile(filename: string): ObserverEntry {
  const slug = filename.replace(/\.(md|mdx)$/, '')
  const raw = fs.readFileSync(path.join(observersDir, filename), 'utf8')
  const { data, content } = matter(raw)

  return {
    slug,
    observer: str(data.observer) ?? 'ناظر',
    title: str(data.title) ?? slug,
    summary: str(data.summary) ?? '',
    quote: str(data.quote),
    system: str(data.system),
    date: data.date ? new Date(data.date) : new Date(0),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    body: splitParagraphs(content),
    draft: data.draft === true
  }
}

function listFiles(): string[] {
  if (!fs.existsSync(observersDir)) return []
  return fs
    .readdirSync(observersDir)
    .filter((name) => name.endsWith('.md') || name.endsWith('.mdx'))
}

function readAll(): ObserverEntry[] {
  return listFiles()
    .map(readObserverFile)
    .filter((entry) => !entry.draft)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}

export function getAllObservations(): ObserverEntry[] {
  return readAll()
}

export function getObservation(slug: string): ObserverEntry | null {
  const candidates = [`${slug}.md`, `${slug}.mdx`]
  const filename = candidates.find((name) => fs.existsSync(path.join(observersDir, name)))
  if (!filename) return null
  const entry = readObserverFile(filename)
  return entry.draft ? null : entry
}

export function getObservationSlugs(): string[] {
  return readAll().map((entry) => entry.slug)
}
