import { NextResponse } from 'next/server'
import { searchContent } from '@/lib/search'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const query = (params.get('q') ?? '').trim().slice(0, 100)

  if (!query) {
    return NextResponse.json(
      { query: '', total: 0, results: [] },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const requested = Number(params.get('limit'))
  const limit = Number.isFinite(requested) && requested > 0 ? Math.min(Math.floor(requested), 50) : 20

  try {
    const { total, results } = searchContent(query, limit)
    return NextResponse.json(
      { query, total, results },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (error) {
    console.error('search failed', error)
    return NextResponse.json(
      { error: 'search_unavailable' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }
}
