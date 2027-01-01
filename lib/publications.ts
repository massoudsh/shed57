import { getAllArchitectures } from '@/lib/architectures'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import type { ContentKind } from '@/lib/taxonomy'

type PublicationKind = Exclude<ContentKind, 'page' | 'tool'>

export interface Publication {
  title: string
  href: string
  date: Date
  summary: string
  tags: string[]
  kind: PublicationKind
  discovery: { latest: boolean; feed: boolean; sitemap: boolean }
}

const publicationPolicy = { latest: true, feed: true, sitemap: true } as const

export function loadPublicationCollections() {
  return {
    posts: getAllPosts(),
    experiences: getAllExperiences(),
    concepts: getAllConcepts(),
    playbooks: getAllPlaybooks(),
    architectures: getAllArchitectures()
  }
}

type Collections = ReturnType<typeof loadPublicationCollections>
type Meta = { slug: string; title: string; date: Date; tags: string[] }
type Summarised = { summary?: string; description?: string }

function adapt<T extends Meta>(
  entries: T[], prefix: string, kind: PublicationKind, summary: (item: T) => string
): Publication[] {
  return entries.map((item) => ({
    title: item.title, href: `/${prefix}/${item.slug}`, date: item.date, summary: summary(item),
    kind, tags: item.tags, discovery: publicationPolicy
  }))
}

const summary = (item: Summarised) => item.summary ?? item.description ?? ''

export function collectPublications(collections: Collections = loadPublicationCollections()): Publication[] {
  return [
    ...adapt(collections.posts, 'blog', 'post', (post) => post.description),
    ...adapt(collections.experiences, 'experiences', 'experience', summary),
    ...adapt(collections.concepts, 'concepts', 'concept', summary),
    ...adapt(collections.playbooks, 'playbook', 'playbook', summary),
    ...adapt(collections.architectures, 'architecture', 'architecture', summary)
  ].sort((a, b) => b.date.getTime() - a.date.getTime() || a.href.localeCompare(b.href))
}
