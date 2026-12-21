'use client'

import { useEffect, useState } from 'react'
import { copyText } from '@/lib/clipboard'
import { site } from '@/lib/site'

interface ShareActionsProps {
  title: string
  /** Site-relative path, e.g. `/blog/shishe`. */
  path: string
}

type CopyState = 'idle' | 'copied' | 'failed'

export function ShareActions({ title, path }: ShareActionsProps) {
  const [url, setUrl] = useState(`${site.url}${path}`)
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const [canShare, setCanShare] = useState(false)

  useEffect(() => {
    setUrl(window.location.href)
    setCanShare(typeof navigator.share === 'function')
  }, [])

  useEffect(() => {
    if (copyState === 'idle') return
    const timer = window.setTimeout(() => setCopyState('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [copyState])

  const handleCopy = async () => {
    const ok = await copyText(url)
    setCopyState(ok ? 'copied' : 'failed')
  }

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title, url })
    } catch {
      // The visitor dismissed the share sheet — nothing to report.
    }
  }

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  return (
    <div className="article-share" role="group" aria-label="اشتراک‌گذاری این صفحه">
      <span className="article-share__label">اشتراک‌گذاری</span>

      <button
        type="button"
        className="article-share__btn"
        onClick={handleCopy}
        data-state={copyState}
      >
        {copyState === 'copied' ? 'کپی شد' : copyState === 'failed' ? 'کپی نشد — دوباره' : 'کپی نشانی'}
      </button>

      {canShare ? (
        <button type="button" className="article-share__btn" onClick={handleNativeShare}>
          اشتراک‌گذاری
        </button>
      ) : null}

      <a
        className="article-share__btn"
        href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer noopener"
      >
        تلگرام
      </a>
      <a
        className="article-share__btn"
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer noopener"
      >
        X
      </a>

      <span className="sr-only" aria-live="polite">
        {copyState === 'copied'
          ? 'نشانی در کلیپ‌بورد کپی شد'
          : copyState === 'failed'
            ? 'کپی نشانی ممکن نشد'
            : ''}
      </span>
    </div>
  )
}
