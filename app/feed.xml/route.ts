import { getAllPosts, type PostMeta } from '@/lib/posts'
import { site } from '@/lib/site'

export const dynamic = 'force-dynamic'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function item(post: PostMeta): string {
  const url = `${site.url}/blog/${post.slug}`
  const categories = post.tags
    .map((tag) => `      <category>${escapeXml(tag)}</category>`)
    .join('\n')

  return [
    '    <item>',
    `      <title>${escapeXml(post.title)}</title>`,
    `      <link>${escapeXml(url)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
    `      <pubDate>${post.date.toUTCString()}</pubDate>`,
    `      <description>${escapeXml(post.description)}</description>`,
    categories,
    '    </item>'
  ]
    .filter(Boolean)
    .join('\n')
}

export async function GET() {
  const posts = getAllPosts()
  const lastBuild = posts[0]?.date ?? new Date()

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(site.title)}</title>`,
    `    <link>${escapeXml(site.url)}</link>`,
    `    <description>${escapeXml(site.description)}</description>`,
    '    <language>fa-IR</language>',
    `    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(`${site.url}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    ...posts.map(item),
    '  </channel>',
    '</rss>',
    ''
  ].join('\n')

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600'
    }
  })
}
