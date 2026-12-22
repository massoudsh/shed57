import { NextResponse } from 'next/server'
import { getAllArchitectures } from '@/lib/architectures'
import { charterCategories } from '@/lib/charter'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import { practices } from '@/lib/rhythm'
import { site } from '@/lib/site'

export const dynamic = 'force-dynamic'

const VERSION = '1.0.0'

export async function GET() {
  const posts = getAllPosts()
  const concepts = getAllConcepts()
  const experiences = getAllExperiences()
  const playbooks = getAllPlaybooks()
  const architectures = getAllArchitectures()

  const latest = [
    posts[0]?.date,
    experiences[0]?.date,
    concepts[0]?.date,
    playbooks[0]?.date,
    architectures[0]?.date
  ]
    .filter((date): date is Date => date instanceof Date && date.getTime() > 0)
    .sort((a, b) => b.getTime() - a.getTime())[0]

  return NextResponse.json(
    {
      ok: true,
      status: 'up',
      service: 'shed57',
      site: site.url,
      version: VERSION,
      time: new Date().toISOString(),
      latestContent: latest?.toISOString() ?? null,
      content: {
        posts: posts.length,
        concepts: concepts.length,
        experiences: experiences.length,
        playbooks: playbooks.length,
        architectures: architectures.length,
        principles: charterCategories.reduce((sum, item) => sum + item.principles.length, 0),
        practices: practices.length
      },
      endpoints: {
        search: '/api/search?q={query}&kind={all|post|concept|experience|playbook|architecture}',
        feed: '/feed.xml',
        sitemap: '/sitemap.xml'
      }
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
