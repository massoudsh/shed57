import type { APIRoute } from 'astro'
import config from '@/site-config'

export const GET: APIRoute = ({ site }) => {
  const payload = {
    title: config.title,
    description: config.description,
    author: config.author,
    language: config.locale.lang,
    url: site?.toString() ?? import.meta.env.SITE ?? null,
    social: config.footer.social
  }

  return new Response(JSON.stringify(payload), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600'
    }
  })
}
