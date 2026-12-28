import { getAllArchitectures } from '@/lib/architectures'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { getAllObservations } from '@/lib/observers'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import { site } from '@/lib/site'

export type FeedKind = 'نوشته' | 'تجربه' | 'مفهوم' | 'دفترچه' | 'معماری' | 'ناظر'

export interface FeedItem {
  title: string
  url: string
  date: Date
  summary: string
  tags: string[]
  kind: FeedKind
}

/** Every published item across all sections, newest first. */
export function collectFeedItems(): FeedItem[] {
  const posts: FeedItem[] = getAllPosts().map((post) => ({
    title: post.title,
    url: `${site.url}/blog/${post.slug}`,
    date: post.date,
    summary: post.description,
    tags: post.tags,
    kind: 'نوشته'
  }))

  const experiences: FeedItem[] = getAllExperiences().map((experience) => ({
    title: experience.title,
    url: `${site.url}/experiences/${experience.slug}`,
    date: experience.date,
    summary: experience.summary,
    tags: experience.tags,
    kind: 'تجربه'
  }))

  const concepts: FeedItem[] = getAllConcepts().map((concept) => ({
    title: concept.title,
    url: `${site.url}/concepts/${concept.slug}`,
    date: concept.date,
    summary: concept.summary,
    tags: concept.tags,
    kind: 'مفهوم'
  }))

  const playbooks: FeedItem[] = getAllPlaybooks().map((playbook) => ({
    title: playbook.title,
    url: `${site.url}/playbook/${playbook.slug}`,
    date: playbook.date,
    summary: playbook.summary,
    tags: playbook.tags,
    kind: 'دفترچه'
  }))

  const architectures: FeedItem[] = getAllArchitectures().map((architecture) => ({
    title: architecture.title,
    url: `${site.url}/architecture/${architecture.slug}`,
    date: architecture.date,
    summary: architecture.summary,
    tags: architecture.tags,
    kind: 'معماری'
  }))

  const observations: FeedItem[] = getAllObservations().map((observation) => ({
    title: observation.title,
    url: `${site.url}/observers/${observation.slug}`,
    date: observation.date,
    summary: observation.summary,
    tags: observation.tags,
    kind: 'ناظر'
  }))

  return [
    ...posts,
    ...experiences,
    ...concepts,
    ...playbooks,
    ...architectures,
    ...observations
  ].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  )
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function renderItem(item: FeedItem): string {
  const categories = [
    `      <category>${escapeXml(item.kind)}</category>`,
    ...item.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`)
  ].join('\n')

  return [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(item.url)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(item.url)}</guid>`,
    `      <pubDate>${item.date.toUTCString()}</pubDate>`,
    `      <description>${escapeXml(item.summary)}</description>`,
    categories,
    '    </item>'
  ].join('\n')
}

/** Renders the complete RSS 2.0 document for the site. */
export function renderFeed(): string {
  const items = collectFeedItems()
  const lastBuild = items[0]?.date ?? new Date()

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(site.title)}</title>`,
    `    <link>${escapeXml(site.url)}</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    '    <language>fa-IR</language>',
    `    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(`${site.url}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    ...items.map(renderItem),
    '  </channel>',
    '</rss>',
    ''
  ].join('\n')
}
