'use client'

import { useEffect, useState } from 'react'
import { BulbIcon } from '@/components/BulbIcon'

interface ShareActionsProps {
  title: string
  url: string
  lang?: 'fa' | 'en'
}

/** Share row with a copy-link affordance, matching Substack/Medium post sharing. */
export function ShareActions({ title, url, lang = 'fa' }: ShareActionsProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const labels = {
    share: lang === 'fa' ? 'هم‌رسانی' : 'Share',
    copy: lang === 'fa' ? 'کپی نشانی' : 'Copy link',
    copied: lang === 'fa' ? 'کپی شد' : 'Copied'
  }

  return (
    <div className="share-actions" aria-label={labels.share}>
      <span className="share-actions__label">
        <BulbIcon name="bulb-spark" size={15} />
        {labels.share}
      </span>
      <button
        type="button"
        className="vf-btn vf-btn--outline vf-btn--sm"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url)
            setCopied(true)
          } catch {
            setCopied(false)
          }
        }}
      >
        <BulbIcon name="bulb-idea" size={14} />
        {copied ? labels.copied : labels.copy}
      </button>
      <a
        className="vf-btn vf-btn--ghost vf-btn--sm"
        href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer noopener"
      >
        Telegram
      </a>
      <a
        className="vf-btn vf-btn--ghost vf-btn--sm"
        href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer noopener"
      >
        X
      </a>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? labels.copied : ''}
      </span>
    </div>
  )
}
