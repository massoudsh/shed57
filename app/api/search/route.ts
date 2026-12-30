import { NextResponse } from 'next/server'
import { searchContent } from '@/lib/search'
import { searchKinds, type SearchKind } from '@/lib/search-types'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store' }

function parseKind(value: string | null): SearchKind | 'all' {
  return value && (searchKinds as string[]).includes(value) ? (value as SearchKind) : 'all'
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const query = (params.get('q') ?? '').trim().slice(0, 100)
  const kind = parseKind(params.get('kind'))

  if (!query) {
    return NextResponse.json(
      {
        query: '',
        kind,
        total: 0,
        counts: { post: 0, experience: 0, concept: 0, playbook: 0, architecture: 0, observer: 0, page: 0, tool: 0 },
        results: []
      },
      { headers: NO_STORE }
    )
  }

  const requested = Number(params.get('limit'))
  const limit = Number.isFinite(requested) && requested > 0 ? Math.min(Math.floor(requested), 50) : 20

  try {
    const { total, counts, results } = searchContent(query, { limit, kind })
    return NextResponse.json({ query, kind, total, counts, results }, { headers: NO_STORE })
  } catch (error) {
    console.error('search failed', error)
    return NextResponse.json(
      { error: 'search_unavailable' },
      { status: 500, headers: NO_STORE }
    )
  }
}
