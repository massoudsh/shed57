'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site'

function escapeVCard(value: string): string {
  return value.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
}

/** vCard 3.0 — opens in iOS Contacts, Android, and Outlook. */
function buildVCard(): string {
  const { card } = site
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCard(card.name)}`]

  const [first, ...rest] = card.name.split(' ')
  lines.push(`N:${escapeVCard(rest.join(' '))};${escapeVCard(first)};;;`)

  if (card.nameEn) lines.push(`NICKNAME:${escapeVCard(card.nameEn)}`)
  if (card.role) lines.push(`TITLE:${escapeVCard(card.role)}`)
  if (card.email) lines.push(`EMAIL;TYPE=INTERNET:${card.email}`)
  lines.push(`URL:${site.url}`)

  for (const social of site.social) {
    lines.push(`X-SOCIALPROFILE;TYPE=${social.label.toLowerCase()}:${social.href}`)
  }

  lines.push('END:VCARD')
  return lines.join('\r\n')
}

function useSavedState() {
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 2200)
    return () => window.clearTimeout(timer)
  }, [saved])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  return { saved, setSaved, copied, setCopied }
}

export function VisitCard() {
  const { card } = site
  const { saved, setSaved, copied, setCopied } = useSavedState()

  const saveContact = () => {
    const blob = new Blob([buildVCard()], { type: 'text/vcard;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'massoud-shemirani.vcf'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setSaved(true)
  }

  const copySite = async () => {
    try {
      await navigator.clipboard.writeText(site.url)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="visit-card" aria-labelledby="visit-card-name">
      <div className="visit-card__glow" aria-hidden />

      <div className="visit-card__inner">
        <div className="visit-card__portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/portrait.jpg" alt={card.name} />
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
                <span aria-hidden>↗</span>
              </a>
            ))}
          </div>

          <div className="visit-card__actions">
            <button type="button" className="btn btn--red" onClick={saveContact}>
              {saved ? 'ذخیره شد' : 'ذخیره در مخاطبین'}
            </button>
            <button type="button" className="visit-card__ghost" onClick={copySite}>
              {copied ? 'کپی شد' : 'کپی نشانی'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
