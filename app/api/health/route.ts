import { NextResponse } from 'next/server'
import { getAllArchitectures } from '@/lib/architectures'
import { charterCategories } from '@/lib/charter'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { getAllObservations } from '@/lib/observers'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'
import { practices } from '@/lib/rhythm'
import { searchKinds } from '@/lib/search-types'
import { site } from '@/lib/site'

export const dynamic = 'force-dynamic'

const VERSION = '1.0.0'

export async function GET() {
  const posts = getAllPosts()
  const concepts = getAllConcepts()
  const experiences = getAllExperiences()
  const playbooks = getAllPlaybooks()
  const architectures = getAllArchitectures()
  const observations = getAllObservations()

  const latest = [...posts, ...experiences, ...concepts, ...playbooks, ...architectures, ...observations]
    .map((item) => item.date)
    .filter((date) => date instanceof Date && !Number.isNaN(date.getTime()))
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
        observers: observations.length,
        principles: charterCategories.reduce((sum, item) => sum + item.principles.length, 0),
        practices: practices.length
      },
      endpoints: {
        search: `/api/search?q={query}&kind={${['all', ...searchKinds].join('|')}}`,
        fekrgah: '/fekrgah',
        feed: '/feed.xml',
        sitemap: '/sitemap.xml'
      }
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
