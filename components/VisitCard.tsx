'use client'

import { useEffect, useState } from 'react'
import { exportVisitCard, type CardExportFormat } from '@/lib/card-export'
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

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3v12" strokeLinecap="round" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 18.5h16" strokeLinecap="round" />
    </svg>
  )
}

export function VisitCard() {
  const { card } = site
  const { saved, setSaved, copied, setCopied } = useSavedState()
  const [exporting, setExporting] = useState<CardExportFormat | null>(null)
  const [exported, setExported] = useState<CardExportFormat | null>(null)
  const [exportFailed, setExportFailed] = useState(false)

  useEffect(() => {
    if (!exported && !exportFailed) return
    const timer = window.setTimeout(() => {
      setExported(null)
      setExportFailed(false)
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [exported, exportFailed])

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

  const exportCard = async (format: CardExportFormat) => {
    if (exporting) return
    setExportFailed(false)
    setExported(null)
    setExporting(format)
    try {
      await exportVisitCard(format)
      setExported(format)
    } catch {
      setExportFailed(true)
    } finally {
      setExporting(null)
    }
  }

  const exportLabel = (format: CardExportFormat) => {
    if (exporting === format) return 'در حال ساخت…'
    if (exported === format) return 'آماده شد'
    return format === 'jpeg' ? 'JPEG' : 'PDF'
  }

  return (
    <section className="visit-card" aria-labelledby="visit-card-name">
      <div className="visit-card__aurora" aria-hidden="true" />

      <div className="visit-card__inner">
        <div className="visit-card__grid" aria-hidden="true" />
        <div className="visit-card__scan" aria-hidden="true" />
        <span className="visit-card__corner visit-card__corner--tr" aria-hidden="true" />
        <span className="visit-card__corner visit-card__corner--tl" aria-hidden="true" />
        <span className="visit-card__corner visit-card__corner--br" aria-hidden="true" />
        <span className="visit-card__corner visit-card__corner--bl" aria-hidden="true" />

        <div className="visit-card__portrait">
          <div className="visit-card__portrait-frame">
            <span className="visit-card__portrait-ring" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/portrait.jpg"
              alt={`پرترهٔ ${card.name}`}
              width={1024}
              height={1024}
            />
            <span className="visit-card__portrait-sheen" aria-hidden="true" />
          </div>
          <span className="visit-card__plate" dir="ltr">
            <span className="visit-card__pulse" aria-hidden="true" />
            SHED 57 / ID 057
          </span>
        </div>

        <div className="visit-card__body">
          <div className="visit-card__topline">
            <span className="visit-card__kicker">
              <span className="visit-card__dot" aria-hidden="true" />
              کارت ویزیت
            </span>
            <span className="visit-card__coords" dir="ltr" aria-hidden="true">
              DIGITAL CALLING CARD
            </span>
          </div>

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
            <button type="button" className="visit-card__primary" onClick={saveContact}>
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

            <span className="visit-card__exports" aria-label="خروجی تصویری کارت">
              <button
                type="button"
                className="visit-card__export"
                onClick={() => exportCard('jpeg')}
                disabled={exporting !== null}
                aria-label="دانلود کارت ویزیت به صورت JPEG"
              >
                <DownloadIcon />
                {exportLabel('jpeg')}
              </button>
              <button
                type="button"
                className="visit-card__export"
                onClick={() => exportCard('pdf')}
                disabled={exporting !== null}
                aria-label="دانلود کارت ویزیت به صورت PDF"
              >
                <DownloadIcon />
                {exportLabel('pdf')}
              </button>
            </span>
          </div>

          <span className="sr-only" role="status" aria-live="polite">
            {exportFailed
              ? 'ساخت فایل خروجی ممکن نشد؛ دوباره تلاش کن.'
              : exported === 'jpeg'
                ? 'فایل JPEG آماده شد.'
                : exported === 'pdf'
                  ? 'فایل PDF آماده شد.'
                  : copied === 'copied'
                    ? 'نشانی سایت کپی شد'
                    : copied === 'failed'
                      ? 'کپی نشانی ممکن نشد؛ می‌توانی نشانی را دستی بردار.'
                      : ''}
          </span>
        </div>
      </div>
    </section>
  )
}
