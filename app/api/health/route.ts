import { NextResponse } from 'next/server'
import { getAllConcepts } from '@/lib/concepts'
import { getAllExperiences } from '@/lib/experiences'
import { getAllPlaybooks } from '@/lib/playbooks'
import { getAllPosts } from '@/lib/posts'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: 'shed57',
      time: new Date().toISOString(),
      content: {
        posts: getAllPosts().length,
        concepts: getAllConcepts().length,
        experiences: getAllExperiences().length,
        playbooks: getAllPlaybooks().length
      }
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
