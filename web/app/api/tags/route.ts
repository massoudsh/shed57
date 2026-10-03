import { getUniqueTags } from '@/lib/blog'
import { jsonResponse } from '@/lib/json-response'

export async function GET() {
  return jsonResponse(
    { tags: getUniqueTags() },
    { headers: { 'cache-control': 'public, max-age=300' } }
  )
}
