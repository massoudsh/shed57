import { jsonResponse } from '@/lib/json-response'

export async function GET() {
  return jsonResponse(
    { quote: 'هر روز چیزی کوچک بساز؛ عادت‌های سالم به دنبالش می‌آیند.' },
    { headers: { 'cache-control': 'public, max-age=3600' } }
  )
}
