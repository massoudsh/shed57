import type { APIRoute } from 'astro'

const quote = {
  quote: 'هر روز چیزی کوچک بساز؛ عادت‌های سالم به دنبالش می‌آیند.'
}

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(quote), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600'
    }
  })
}

