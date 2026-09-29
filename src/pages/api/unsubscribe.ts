import type { APIRoute } from 'astro'
import { DatabaseService } from '@/lib/database'

export const prerender = false

function html(body: string, status = 200) {
  return new Response(
    `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>لغو اشتراک</title><body style="font-family:sans-serif;max-width:32rem;margin:4rem auto;text-align:center">${body}</body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } }
  )
}

export const GET: APIRoute = async ({ url }) => {
  const token = url.searchParams.get('token')
  if (!token) {
    return html('<p>لینک نامعتبر است.</p>', 400)
  }

  try {
    await DatabaseService.unsubscribeByToken(token)
    return html('<p>اشتراک شما با موفقیت لغو شد.</p>')
  } catch {
    return html('<p>این لینک منقضی شده یا قبلاً استفاده شده است.</p>', 404)
  }
}
