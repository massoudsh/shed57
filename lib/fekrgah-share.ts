import { decodePayload, importTexts, type FekrgahState } from '@/lib/fekrgah'

export const shareDisclosure = 'متنِ قابل‌خواندنِ فکر یا پاسخ‌های تو در خود لینک قرار می‌گیرد؛ هرکس لینک را داشته باشد می‌تواند آن را بخواند و دوباره بفرستد. این با ذخیرهٔ محلی در مرورگر فرق دارد. متن حساس را به اشتراک نگذار.'

export function importSharedLocation(
  state: FekrgahState,
  location: Pick<Location, 'pathname' | 'search' | 'hash'>,
  options: Parameters<typeof importTexts>[2]
) {
  const query = new URLSearchParams(location.search)
  const fragment = location.hash.startsWith('#f=') ? new URLSearchParams(location.hash.slice(1)) : null
  const token = fragment?.get('f') ?? query.get('f')
  if (token === null) return { state, arrived: null, cleanHref: null }

  const texts = decodePayload(token)
  const next = texts ? importTexts(state, texts, options) : state
  query.delete('f')
  const search = query.toString()
  return {
    state: next,
    arrived: next !== state && next.activeThreadId && texts
      ? { text: texts[0], threadId: next.activeThreadId }
      : null,
    cleanHref: `${location.pathname}${search ? `?${search}` : ''}${fragment ? '' : location.hash}`
  }
}
