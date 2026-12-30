import { getAllArchitectures, getArchitecture } from '@/lib/architectures'
import { getAllConcepts, getConcept } from '@/lib/concepts'
import { getAllExperiences, getExperience } from '@/lib/experiences'
import { getAllObservations } from '@/lib/observers'
import { getAllPlaybooks, getPlaybook } from '@/lib/playbooks'
import { getAllPosts, getPost } from '@/lib/posts'
import type { SearchKind } from '@/lib/search-types'

type PublicationKind = Exclude<SearchKind, 'page' | 'tool'>

export interface Publication {
  title: string
  href: string
  date: Date
  summary: string
  tags: string[]
  kind: PublicationKind
  discovery: { latest: boolean; feed: boolean; search: boolean; sitemap: boolean }
  readSearchBody: () => string
}

const publicationPolicy = { latest: true, feed: true, search: true, sitemap: true } as const

export function loadPublicationCollections() {
  return {
    posts: getAllPosts(),
    experiences: getAllExperiences(),
    concepts: getAllConcepts(),
    playbooks: getAllPlaybooks(),
    architectures: getAllArchitectures(),
    observations: getAllObservations()
  }
}

type Collections = ReturnType<typeof loadPublicationCollections>
type Meta = { slug: string; title: string; date: Date; tags: string[] }
type Gallery = ReadonlyArray<{ title?: string; meta?: string; caption?: string }>

function galleryBody(entry: { gallery: Gallery; content: string } | null): string {
  if (!entry) return ''
  return [...entry.gallery.map((image) => [image.title, image.meta, image.caption].filter(Boolean).join(' — ')), entry.content].join('\n')
}

function adapt<T extends Meta>(
  entries: T[], prefix: string, kind: PublicationKind, summary: (item: T) => string,
  body: (item: T) => string
): Publication[] {
  return entries.map((item) => ({
    title: item.title, href: `/${prefix}/${item.slug}`, date: item.date, summary: summary(item),
    kind, tags: item.tags, discovery: publicationPolicy, readSearchBody: () => body(item)
  }))
}

const summary = (item: { summary: string }) => item.summary

export function collectPublications(collections: Collections = loadPublicationCollections()): Publication[] {
  return [
    ...adapt(collections.posts, 'blog', 'post', (post) => post.description, ({ slug }) => getPost(slug)?.content ?? ''),
    ...adapt(collections.experiences, 'experiences', 'experience', summary, ({ slug }) => galleryBody(getExperience(slug))),
    ...adapt(collections.concepts, 'concepts', 'concept', summary, ({ slug }) => galleryBody(getConcept(slug))),
    ...adapt(collections.playbooks, 'playbook', 'playbook', summary, ({ slug }) => {
      const entry = getPlaybook(slug)
      return entry ? [...entry.steps.map((step) => [step.title, step.detail].filter(Boolean).join(' — ')), galleryBody(entry)].join('\n') : ''
    }),
    ...adapt(collections.architectures, 'architecture', 'architecture', summary, ({ slug }) => galleryBody(getArchitecture(slug))),
    ...adapt(collections.observations, 'observers', 'observer', summary, (entry) =>
      [entry.observer, entry.system ?? '', entry.quote ?? '', ...entry.body].join('\n\n'))
  ].sort((a, b) => b.date.getTime() - a.date.getTime() || a.href.localeCompare(b.href))
}
