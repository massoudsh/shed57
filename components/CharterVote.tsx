'use client'

import { useEffect, useState } from 'react'
import { faDigits } from '@/lib/persian'

const STORAGE_KEY = 'shed57.charter-vote.v1'
const MAX_TOPIC = 120

const partners = [
  { id: 'a', label: 'شریک الف' },
  { id: 'b', label: 'شریک ب' }
] as const

type PartnerId = (typeof partners)[number]['id']

interface VoteUse {
  year: string
  at: string
  topic?: string
}

type VoteState = Partial<Record<PartnerId, VoteUse>>

function persianYear(date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('fa-IR-u-nu-latn', {
      year: 'numeric',
      timeZone: 'Asia/Tehran'
    }).format(date)
    const match = formatted.match(/\d{4}/)
    if (match) return match[0]
  } catch {
    // fall through to the Gregorian year
  }
  return String(date.getFullYear())
}

function formatDay(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      dateStyle: 'long',
      timeZone: 'Asia/Tehran'
    }).format(date)
  } catch {
    return ''
  }
}

function sanitize(raw: string | null, currentYear: string): VoteState {
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const result: VoteState = {}
    for (const partner of partners) {
      const entry = parsed[partner.id]
      if (!entry || typeof entry !== 'object') continue
      const record = entry as Record<string, unknown>
      if (record.year !== currentYear) continue
      const at = typeof record.at === 'string' ? record.at : ''
      if (!at) continue
      const topic =
        typeof record.topic === 'string' && record.topic.trim()
          ? record.topic.trim().slice(0, MAX_TOPIC)
          : undefined
      result[partner.id] = { year: currentYear, at, topic }
    }
    return result
  } catch {
    return {}
  }
}

export function CharterVote() {
  const [year, setYear] = useState('')
  const [used, setUsed] = useState<VoteState>({})
  const [ready, setReady] = useState(false)
  const [pending, setPending] = useState<PartnerId | null>(null)
  const [topic, setTopic] = useState('')

  useEffect(() => {
    const current = persianYear()
    setYear(current)
    try {
      setUsed(sanitize(window.localStorage.getItem(STORAGE_KEY), current))
    } catch {
      setUsed({})
    }
    setReady(true)
  }, [])

  function persist(next: VoteState) {
    setUsed(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Storage unavailable — the choice holds for this visit only.
    }
  }

  function openConfirm(id: PartnerId) {
    setPending(id)
    setTopic('')
  }

  function confirm() {
    if (!pending || !year) return
    const clean = topic.trim().slice(0, MAX_TOPIC)
    persist({
      ...used,
      [pending]: { year, at: new Date().toISOString(), topic: clean || undefined }
    })
    setPending(null)
    setTopic('')
  }

  const pendingPartner = partners.find((partner) => partner.id === pending) ?? null
  const nextYear = year ? faDigits(Number(year) + 1) : ''
  const usedCount = partners.filter((partner) => used[partner.id]).length
  const statusText = !ready
    ? ''
    : usedCount === 2
      ? `هر دو حق رأی سال ${faDigits(year)} استفاده شده است. دور بعد: فروردین ${nextYear}.`
      : usedCount === 1
        ? `یکی از دو حق رأی سال ${faDigits(year)} استفاده شده است.`
        : `هر دو حق رأی سال ${faDigits(year)} در دسترس است.`

  return (
    <div className="charter-vote__board glass">
      <div className="charter-vote__board-head">
        <h3 className="charter-vote__board-title">دفتر حق رأی</h3>
        <p className="charter-vote__board-meta">
          {year ? (
            <>
              سال <strong>{faDigits(year)}</strong> · حق رأیِ استفاده‌نشده تا پایان اسفند معتبر است
            </>
          ) : (
            '\u00A0'
          )}
        </p>
      </div>

      <div className="charter-vote__partners">
        {partners.map((partner) => {
          const record = used[partner.id]
          const isUsed = Boolean(record)
          return (
            <div
              key={partner.id}
              className="charter-vote__partner"
              data-used={isUsed ? 'true' : 'false'}
            >
              <div className="charter-vote__partner-head">
                <span className="charter-vote__partner-name">{partner.label}</span>
                <span className="charter-vote__status" data-used={isUsed ? 'true' : 'false'}>
                  {ready ? (isUsed ? 'استفاده‌شده' : 'در دسترس') : '…'}
                </span>
              </div>

              {record ? (
                <>
                  <p className="charter-vote__record">
                    {record.topic ? (
                      <>
                        موضوع: <strong>{record.topic}</strong>
                      </>
                    ) : (
                      'بدون موضوع ثبت‌شده'
                    )}
                  </p>
                  <p className="charter-vote__record-date">{formatDay(record.at)}</p>
                </>
              ) : (
                <p className="charter-vote__hint">
                  {ready
                    ? `در سال ${faDigits(year)} هنوز استفاده نشده.`
                    : 'در حال خواندن وضعیت این سال…'}
                </p>
              )}

              <button
                type="button"
                className="btn btn--glass charter-vote__use"
                disabled={!ready || isUsed}
                onClick={() => openConfirm(partner.id)}
              >
                {isUsed ? 'امسال استفاده شد' : 'استفاده از حق رأی'}
              </button>
            </div>
          )
        })}
      </div>

      {pendingPartner ? (
        <div
          className="charter-vote__confirm"
          role="group"
          aria-label={`ثبت حق رأی ${pendingPartner.label}`}
        >
          <p className="charter-vote__confirm-text">
            {pendingPartner.label}، مطمئنی؟ ثبت این رأی برای سال {faDigits(year)} یک‌بارمصرف
            است و تا فروردین {nextYear} برنمی‌گردد. استفاده از آن یعنی پروتکل بن‌بست را تا
            مرحلهٔ گفتگو و تعریف گزینه‌ها رفته‌اید.
          </p>
          <label className="charter-vote__field">
            <span>موضوع رأی (اختیاری)</span>
            <input
              type="text"
              value={topic}
              maxLength={MAX_TOPIC}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="مثلاً: خرید خانهٔ مشترک"
            />
          </label>
          <div className="charter-vote__confirm-actions">
            <button type="button" className="btn btn--primary" onClick={confirm}>
              ثبت استفاده از حق رأی
            </button>
            <button
              type="button"
              className="btn btn--glass"
              onClick={() => {
                setPending(null)
                setTopic('')
              }}
            >
              انصراف
            </button>
          </div>
        </div>
      ) : null}

      <p className="charter-vote__foot" role="status" aria-live="polite">
        {statusText || '\u00A0'}
      </p>
      <p className="charter-vote__foot-note">
        این دفتر فقط روی همین مرورگر ذخیره می‌شود و جای ثبت رسمی در جلسه را نمی‌گیرد؛
        تصمیم همان روز نوشته و در بازبینی ۶ ماهه مرور می‌شود.
      </p>
    </div>
  )
}
