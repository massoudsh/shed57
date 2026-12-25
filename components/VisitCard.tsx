'use client'

import { useEffect, useState } from 'react'
import { copyText } from '@/lib/clipboard'
import { site } from '@/lib/site'
import { buildSiteVCard, vcardFilename } from '@/lib/vcard'

function useSavedState() {
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 2200)
    return () => window.clearTimeout(timer)
  }, [saved])

  useEffect(() => {
    if (copied === 'idle') return
    const timer = window.setTimeout(() => setCopied('idle'), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  return { saved, setSaved, copied, setCopied }
}

export function VisitCard() {
  const { card } = site
  const { saved, setSaved, copied, setCopied } = useSavedState()

  const saveContact = () => {
    const blob = new Blob([buildSiteVCard()], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = vcardFilename(card.nameEn)
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setSaved(true)
  }

  const copySite = async () => {
    const ok = await copyText(site.url)
    setCopied(ok ? 'copied' : 'failed')
  }

  return (
    <section className="visit-card" aria-labelledby="visit-card-name">
      <div className="visit-card__glow" aria-hidden="true" />

      <div className="visit-card__inner glass">
        <div className="visit-card__portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/portrait.jpg"
            alt={`پرترهٔ ${card.name}`}
            width={1024}
            height={1024}
          />
        </div>

        <div className="visit-card__body">
          <span className="visit-card__kicker">کارت ویزیت</span>
          <h2 id="visit-card-name" className="visit-card__name">
            {card.name}
          </h2>
          {card.role ? <p className="visit-card__role">{card.role}</p> : null}
          {card.nameEn ? (
            <p className="visit-card__latin" dir="ltr">
              {card.nameEn}
            </p>
          ) : null}

          <dl className="visit-card__rows">
            {card.email ? (
              <div>
                <dt>ایمیل</dt>
                <dd>
                  <a href={`mailto:${card.email}`} dir="ltr">
                    {card.email}
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt>وب‌سایت</dt>
              <dd>
                <a href={site.url} dir="ltr">
                  {card.site}
                </a>
              </dd>
            </div>
          </dl>

          <div className="visit-card__links" aria-label="شبکه‌های اجتماعی">
            {site.social.map((social) => (
              <a
                key={social.href}
                className="visit-card__link"
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {social.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <div className="visit-card__actions">
            <button type="button" className="btn btn--rose" onClick={saveContact}>
              {saved ? 'ذخیره شد' : 'ذخیره در مخاطبین'}
            </button>
            <button
              type="button"
              className="visit-card__ghost"
              onClick={copySite}
              data-state={copied}
            >
              {copied === 'copied'
                ? 'کپی شد'
                : copied === 'failed'
                  ? 'کپی نشد، دوباره تلاش کن'
                  : 'کپی نشانی'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied === 'copied'
                ? 'نشانی سایت کپی شد'
                : copied === 'failed'
                  ? 'کپی نشانی ممکن نشد؛ می‌توانی نشانی را دستی بردار.'
                  : ''}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
