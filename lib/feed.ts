import { collectPublications, type Publication } from '@/lib/publications'
import { searchKindLabels } from '@/lib/search-types'
import { site } from '@/lib/site'

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function renderItem(item: Publication): string {
  const url = `${site.url}${item.href}`
  const categories = [
    `      <category>${escapeXml(searchKindLabels[item.kind])}</category>`,
    ...item.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`)
  ].join('\n')

  return [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(url)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
    `      <pubDate>${item.date.toUTCString()}</pubDate>`,
    `      <description>${escapeXml(item.summary)}</description>`,
    categories,
    '    </item>'
  ].join('\n')
}

/** Renders the complete RSS 2.0 document for the site. */
export function renderFeed(): string {
  const items = collectPublications().filter((item) => item.discovery.feed)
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
