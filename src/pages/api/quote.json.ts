import type { APIRoute } from 'astro'

const quote = {
  quote: 'Build something small every day and healthy habits will follow.'
}

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(quote), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600'
    }
  })
}

