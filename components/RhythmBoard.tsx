'use client'

import { useEffect, useMemo, useState } from 'react'
import { faDigits } from '@/lib/persian'
import {
  activeEveningRule,
  activePracticeWindow,
  dateKey,
  dayEnd,
  dayStart,
  eveningRules,
  eveningStart,
  fastingWindow,
  formatDuration,
  formatDurationShort,
  formatMinutes,
  fromTimeInput,
  getFastingStatus,
  minBlockMinutes,
  practices,
  rhythmBlocks as defaultBlocks,
  rhythmKindLabels,
  rhythmKinds,
  toTimeInput,
  validateRhythmBlocks,
  type RhythmBlock,
  type RhythmKind
} from '@/lib/rhythm'

const STORAGE_KEY = 'shed57.rhythm.v1'
const HISTORY_DAYS = 14

interface RhythmState {
  blocks: RhythmBlock[]
  checks: Record<string, string[]>
  notes: Record<string, string>
}

const emptyState: RhythmState = { blocks: defaultBlocks, checks: {}, notes: {} }

const weekdayInitials = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش']

function weekdayInitial(date: Date): string {
  return weekdayInitials[date.getDay()] ?? ''
}

function formatLongDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(date)
  } catch {
    return faDigits(dateKey(date))
  }
}

function startOfDay(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

function shiftDays(date: Date, days: number): Date {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

function needForDay(total: number): number {
  return Math.max(1, Math.ceil(total / 2))
}

function normalizeBlocks(value: unknown): RhythmBlock[] | null {
  if (!Array.isArray(value) || value.length === 0) return null

  const blocks: RhythmBlock[] = []
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') return null
    const entry = raw as Record<string, unknown>
    const id = typeof entry.id === 'string' && entry.id ? entry.id : null
    const title = typeof entry.title === 'string' ? entry.title.trim() : ''
    const start = typeof entry.start === 'number' ? Math.round(entry.start) : NaN
    const end = typeof entry.end === 'number' ? Math.round(entry.end) : NaN
    const kind = rhythmKinds.includes(entry.kind as RhythmKind)
      ? (entry.kind as RhythmKind)
      : null
    if (!id || !title || !Number.isFinite(start) || !Number.isFinite(end) || !kind) {
      return null
    }
    if (start < dayStart || end > dayEnd || end - start < minBlockMinutes) {
      return null
    }
    blocks.push({
      id,
      title,
      start,
      end,
      kind,
      detail:
        typeof entry.detail === 'string' && entry.detail.trim()
          ? entry.detail.trim()
          : undefined
    })
  }

  const sorted = blocks.sort((a, b) => a.start - b.start)
  for (let index = 1; index < sorted.length; index += 1) {
    if (sorted[index].start < sorted[index - 1].end) return null
  }
  return sorted
}

function sanitizeChecks(value: unknown): Record<string, string[]> {
  if (!value || typeof value !== 'object') return {}
  const result: Record<string, string[]> = {}
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !Array.isArray(entry)) continue
    const ids = entry.filter((item): item is string => typeof item === 'string')
    if (ids.length) result[key] = Array.from(new Set(ids))
  }
  return result
}

function sanitizeNotes(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object') return {}
  const result: Record<string, string> = {}
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(key) && typeof entry === 'string' && entry.trim()) {
      result[key] = entry.slice(0, 600)
    }
  }
  return result
}

function loadState(): RhythmState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState
    const parsed = JSON.parse(raw) as Partial<RhythmState>
    return {
      blocks: normalizeBlocks(parsed.blocks) ?? defaultBlocks,
      checks: sanitizeChecks(parsed.checks),
      notes: sanitizeNotes(parsed.notes)
    }
  } catch {
    return emptyState
  }
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function RhythmBoard() {
  const [now, setNow] = useState<Date | null>(null)
  const [state, setState] = useState<RhythmState>(emptyState)
  const [loaded, setLoaded] = useState(false)

  const [editing, setEditing] = useState(false)
  const [drafts, setDrafts] = useState<RhythmBlock[]>([])
  const [gapError, setGapError] = useState<string | null>(null)
  const [justSaved, setJustSaved] = useState(false)

  useEffect(() => {
    setState(loadState())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Private mode or full storage: the board still works for this visit.
    }
  }, [state, loaded])

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!justSaved) return
    const timer = window.setTimeout(() => setJustSaved(false), 2600)
    return () => window.clearTimeout(timer)
  }, [justSaved])

  const blocks = useMemo(
    () => [...state.blocks].sort((a, b) => a.start - b.start),
    [state.blocks]
  )

  const minute = now ? now.getHours() * 60 + now.getMinutes() : null
  const todayKey = now ? dateKey(now) : null

  const current =
    minute == null ? null : blocks.find((block) => minute >= block.start && minute < block.end) ?? null
  const next =
    minute == null ? null : blocks.find((block) => block.start > minute) ?? null

  const fasting = minute == null ? null : getFastingStatus(minute)
  const eveningRule = minute == null ? null : activeEveningRule(minute)
  const eveningNote =
    minute == null
      ? '…'
      : eveningRule
        ? `الان: ${eveningRule.label}`
        : minute < eveningStart
          ? `شروع ${formatMinutes(eveningStart)} · ${formatDuration(eveningStart - minute)} دیگر`
          : `از ${formatMinutes(eveningStart)} فعال`

  const doneIds = useMemo(() => {
    if (!todayKey) return new Set<string>()
    return new Set(state.checks[todayKey] ?? [])
  }, [state.checks, todayKey])

  const doneToday = blocks.filter((block) => doneIds.has(block.id)).length
  const total = blocks.length
  const percent = total ? Math.round((doneToday / total) * 100) : 0

  const history = useMemo(() => {
    if (!todayKey) return []
    const [year, month, day] = todayKey.split('-').map(Number)
    const today = new Date(year, month - 1, day)
    const days = Array.from({ length: HISTORY_DAYS }, (_, index) =>
      shiftDays(today, index - (HISTORY_DAYS - 1))
    )
    const need = needForDay(blocks.length)
    return days.map((date) => {
      const key = dateKey(date)
      const checked = new Set(state.checks[key] ?? [])
      const count = blocks.filter((block) => checked.has(block.id)).length
      const ratio = blocks.length ? count / blocks.length : 0
      return { date, key, count, ratio, kept: count >= need, today: key === todayKey }
    })
  }, [todayKey, state.checks, blocks])

  const streak = useMemo(() => {
    if (!todayKey) return 0
    const [year, month, day] = todayKey.split('-').map(Number)
    const today = new Date(year, month - 1, day)
    const need = needForDay(blocks.length)
    const kept = (date: Date) => {
      const checked = new Set(state.checks[dateKey(date)] ?? [])
      const count = blocks.filter((block) => checked.has(block.id)).length
      return count >= need
    }
    let cursor = today
    if (!kept(cursor)) cursor = shiftDays(cursor, -1)
    let count = 0
    while (count < 3660 && kept(cursor)) {
      count += 1
      cursor = shiftDays(cursor, -1)
    }
    return count
  }, [todayKey, state.checks, blocks])

  const draftIssues = useMemo(
    () => (editing ? validateRhythmBlocks(drafts) : []),
    [editing, drafts]
  )
  const sortedDrafts = useMemo(
    () => [...drafts].sort((a, b) => a.start - b.start),
    [drafts]
  )

  const toggleCheck = (id: string) => {
    if (!todayKey) return
    setState((previous) => {
      const existing = previous.checks[todayKey] ?? []
      const nextList = existing.includes(id)
        ? existing.filter((item) => item !== id)
        : [...existing, id]
      return {
        ...previous,
        checks: { ...previous.checks, [todayKey]: nextList }
      }
    })
  }

  const updateNote = (value: string) => {
    if (!todayKey) return
    setState((previous) => ({
      ...previous,
      notes: { ...previous.notes, [todayKey]: value }
    }))
  }

  const jumpTo = (id: string) => {
    const target = document.getElementById(`rhythm-block-${id}`)
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }

  const openEditor = () => {
    setDrafts(blocks.map((block) => ({ ...block })))
    setGapError(null)
    setEditing(true)
  }

  const closeEditor = () => {
    setEditing(false)
    setGapError(null)
  }

  const updateDraft = (id: string, patch: Partial<RhythmBlock>) => {
    setDrafts((previous) =>
      previous.map((block) => (block.id === id ? { ...block, ...patch } : block))
    )
  }

  const removeDraft = (id: string) => {
    setDrafts((previous) => previous.filter((block) => block.id !== id))
    setGapError(null)
  }

  const addDraft = () => {
    const sorted = [...drafts].sort((a, b) => a.start - b.start)
    const gaps: Array<{ start: number; end: number }> = []
    let cursor = dayStart
    for (const block of sorted) {
      if (block.start > cursor) gaps.push({ start: cursor, end: block.start })
      cursor = Math.max(cursor, block.end)
    }
    if (cursor < dayEnd) gaps.push({ start: cursor, end: dayEnd })

    const gap = gaps.sort((a, b) => b.end - b.start - (a.end - a.start))[0]
    if (!gap || gap.end - gap.start < minBlockMinutes) {
      setGapError('جای خالی برای بلوک تازه نیست؛ اول یک بلوک را کوتاه یا حذف کن.')
      return
    }

    const length = Math.min(60, gap.end - gap.start)
    const fresh: RhythmBlock = {
      id: `custom-${Date.now().toString(36)}`,
      title: 'بلوک تازه',
      start: gap.start,
      end: gap.start + length,
      kind: 'practice'
    }
    setDrafts((previous) => [...previous, fresh])
    setGapError(null)
  }

  const resetDrafts = () => {
    setDrafts(defaultBlocks.map((block) => ({ ...block })))
    setGapError(null)
  }

  const saveDrafts = () => {
    if (draftIssues.length) return
    const nextBlocks = [...drafts]
      .sort((a, b) => a.start - b.start)
      .map((block) => ({ ...block, title: block.title.trim() }))
    setState((previous) => ({ ...previous, blocks: nextBlocks }))
    setEditing(false)
    setGapError(null)
    setJustSaved(true)
  }

  const dayRange = dayEnd - dayStart
  const nowLeft =
    minute != null && minute >= dayStart && minute <= dayEnd
      ? ((minute - dayStart) / dayRange) * 100
      : null

  return (
    <div className="rhythm-board">
      <section className="rhythm-status" aria-label="وضعیت همین لحظه">
        <article className="rhythm-card glass rhythm-card--clock">
          <span className="rhythm-card__label">اکنون</span>
          <time className="rhythm-clock" dir="ltr">
            {minute != null ? formatMinutes(minute) : '—:—'}
          </time>
          <span className="rhythm-date">
            {now ? formatLongDate(now) : 'در حال خواندن ساعت…'}
          </span>
        </article>

        <article
          className="rhythm-card glass"
          data-kind={current?.kind ?? 'practice'}
          data-state={current ? 'active' : 'idle'}
        >
          <span className="rhythm-card__label">در جریان</span>
          {current && minute != null ? (
            <>
              <strong className="rhythm-card__title">{current.title}</strong>
              <div className="rhythm-card__bar" aria-hidden="true">
                <span
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(
                        0,
                        ((minute - current.start) / (current.end - current.start)) * 100
                      )
                    )}%`
                  }}
                />
              </div>
              <span className="rhythm-card__foot">
                {formatDuration(current.end - minute)} مانده · تا{' '}
                <span dir="ltr">{formatMinutes(current.end)}</span>
              </span>
            </>
          ) : (
            <>
              <strong className="rhythm-card__title">
                {minute == null
                  ? '…'
                  : minute < dayStart
                    ? 'روز هنوز شروع نشده'
                    : minute >= dayEnd
                      ? 'برنامهٔ امروز تمام شده'
                      : 'بین دو بلوک'}
              </strong>
              <span className="rhythm-card__foot">
                {minute == null
                  ? '…'
                  : minute < dayStart
                    ? `شروع برنامه: ${formatMinutes(dayStart)}`
                    : minute >= dayEnd
                      ? 'وقت خواب و مرور فردا.'
                      : 'نفسی تازه کن.'}
              </span>
            </>
          )}
        </article>

        <article
          className="rhythm-card glass"
          data-kind="meal"
          data-state={fasting ? (fasting.foodOpen ? 'open' : 'closed') : 'idle'}
        >
          <span className="rhythm-card__label">پنجرهٔ غذا · روزهٔ ۱۲:۱۲</span>
          {fasting ? (
            <>
              <strong className="rhythm-card__title">
                {fasting.foodOpen ? 'باز است' : 'بسته است'}
              </strong>
              <span className="rhythm-card__meta" dir="ltr">
                {formatMinutes(fastingWindow.foodStart)} —{' '}
                {formatMinutes(fastingWindow.foodEnd)}
              </span>
              <span className="rhythm-card__foot">
                {formatDuration(fasting.remaining)} تا{' '}
                {fasting.foodOpen ? 'بسته شدن پنجره' : 'باز شدن پنجره'}
              </span>
            </>
          ) : (
            <span className="rhythm-card__foot">…</span>
          )}
        </article>

        <article className="rhythm-card glass">
          <span className="rhythm-card__label">امروز</span>
          <strong className="rhythm-card__title">
            {now ? `${faDigits(doneToday)} از ${faDigits(total)}` : '…'}
          </strong>
          <div className="rhythm-card__bar" aria-hidden="true">
            <span style={{ width: `${percent}%` }} />
          </div>
          <span className="rhythm-card__foot">
            {now
              ? `${faDigits(percent)}٪ انجام شد${streak ? ` · ${faDigits(streak)} روز پیوسته` : ''}`
              : '…'}
          </span>
        </article>
      </section>

      {now ? (
        <p className="rhythm-next">
          <span className="rhythm-next__label">بعدی</span>
          {next ? (
            <>
              <strong>{next.title}</strong>
              <span className="rhythm-next__time" dir="ltr">
                {formatMinutes(next.start)}
              </span>
              <span className="rhythm-next__meta">
                {minute != null ? `${formatDuration(next.start - minute)} دیگر` : ''} ·{' '}
                {formatDurationShort(next.end - next.start)}
              </span>
            </>
          ) : blocks[0] ? (
            <>
              <strong>فردا {formatMinutes(blocks[0].start)}</strong>
              <span className="rhythm-next__meta">{blocks[0].title}</span>
            </>
          ) : null}
        </p>
      ) : null}

      <section
        className="rhythm-evening glass"
        aria-labelledby="rhythm-evening-title"
        data-active={eveningRule?.key ?? 'off'}
      >
        <div className="rhythm-section-head">
          <h2 id="rhythm-evening-title" className="rhythm-section-title">
            از پنج عصر · قواعد ثابت
          </h2>
          <span className="rhythm-section-note">{eveningNote}</span>
        </div>

        <div className="rhythm-evening__rules">
          {eveningRules.map((rule) => {
            const active = eveningRule?.key === rule.key
            const passed = minute != null && minute >= rule.to
            return (
              <article
                key={rule.key}
                className="rhythm-evening__rule"
                data-active={active}
                data-passed={passed}
              >
                <span className="rhythm-evening__time">{rule.label}</span>
                <h3 className="rhythm-evening__title">{rule.title}</h3>
                <p className="rhythm-evening__detail">{rule.detail}</p>
              </article>
            )
          })}
        </div>

        <p className="rhythm-evening__hint">
          این دو قاعده ثابت‌اند و با ویرایش بلوک‌های برنامه عوض نمی‌شوند: از پنج عصر به بعد هر
          ابزار دیجیتالی سایلنت است و شب فقط کتاب همراه، کنار تو می‌ماند.
        </p>
      </section>

      <section className="rhythm-daybar glass" aria-labelledby="rhythm-daybar-title">
        <div className="rhythm-section-head">
          <h2 id="rhythm-daybar-title" className="rhythm-section-title">
            قوس روز
          </h2>
          <span className="rhythm-section-note">
            روی هر بلوک بزن تا در فهرست پیدا شود
          </span>
        </div>

        <div
          className="rhythm-bar"
          dir="rtl"
          role="group"
          aria-label={`نوار روز از ${formatMinutes(dayStart)} تا ${formatMinutes(dayEnd)}`}
        >
          <div className="rhythm-bar__track">
            {blocks.map((block) => {
              const offset = ((block.start - dayStart) / dayRange) * 100
              const width = ((block.end - block.start) / dayRange) * 100
              const active = current?.id === block.id
              return (
                <button
                  key={block.id}
                  type="button"
                  className="rhythm-bar__seg"
                  data-kind={block.kind}
                  data-active={active}
                  style={{ insetInlineStart: `${offset}%`, width: `${width}%` }}
                  onClick={() => jumpTo(block.id)}
                  aria-label={`${block.title}، ${formatMinutes(block.start)} تا ${formatMinutes(block.end)}`}
                  title={`${block.title} · ${formatMinutes(block.start)}–${formatMinutes(block.end)}`}
                >
                  {width >= 12 ? <span className="rhythm-bar__label">{block.title}</span> : null}
                </button>
              )
            })}
            {nowLeft != null ? (
              <span
                className="rhythm-bar__now"
                style={{ insetInlineStart: `${nowLeft}%` }}
                aria-hidden="true"
              />
            ) : null}
          </div>
        </div>

        <div className="rhythm-bar__axis" dir="rtl" aria-hidden="true">
          {[5, 8, 11, 14, 17, 20, 22].map((hour, index, ticks) => (
            <span
              key={hour}
              data-edge={
                index === 0 ? 'start' : index === ticks.length - 1 ? 'end' : undefined
              }
              style={{
                insetInlineStart: `${(((hour * 60 - dayStart) / dayRange) * 100).toFixed(2)}%`
              }}
            >
              <span dir="ltr">{formatMinutes(hour * 60)}</span>
            </span>
          ))}
        </div>

        <div className="rhythm-bar__legend" role="group" aria-label="بلوک‌های قوس روز">
          {blocks.map((block) => {
            const active = current?.id === block.id
            return (
              <button
                key={block.id}
                type="button"
                className="rhythm-bar__chip"
                data-kind={block.kind}
                data-active={active}
                onClick={() => jumpTo(block.id)}
                title={`${block.title} · ${formatMinutes(block.start)}–${formatMinutes(block.end)}`}
              >
                <span className="rhythm-bar__chip-dot" aria-hidden="true" />
                <span className="rhythm-bar__chip-title">{block.title}</span>
                <span className="rhythm-bar__chip-time" dir="ltr">
                  {formatMinutes(block.start)}–{formatMinutes(block.end)}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <div className="rhythm-columns">
        <section className="rhythm-list glass" aria-labelledby="rhythm-list-title">
          <div className="rhythm-section-head">
            <h2 id="rhythm-list-title" className="rhythm-section-title">
              برنامهٔ امروز
            </h2>
            {!editing ? (
              <button type="button" className="btn btn--glass rhythm-edit-toggle" onClick={openEditor}>
                ویرایش برنامه
              </button>
            ) : null}
          </div>

          {justSaved && !editing ? (
            <p className="rhythm-saved" role="status">
              برنامه ذخیره شد.
            </p>
          ) : null}

          {editing ? (
            <form
              className="rhythm-editor"
              onSubmit={(event) => {
                event.preventDefault()
                saveDrafts()
              }}
            >
              <p className="rhythm-editor__hint">
                عنوان، نوع و زمان هر بلوک را عوض کن. هر بلوک باید بین {formatMinutes(dayStart)} و{' '}
                {formatMinutes(dayEnd)} باشد و دست‌کم {faDigits(minBlockMinutes)} دقیقه طول
                بکشد. تغییرات فقط روی همین مرورگر ذخیره می‌شود؛ قواعد ثابت «از پنج عصر» و
                «شب» با این ویرایش عوض نمی‌شوند.
              </p>

              <ul className="rhythm-edit-list">
                {sortedDrafts.map((block) => (
                  <li key={block.id} className="rhythm-edit-row">
                    <input
                      className="rhythm-input rhythm-edit-title"
                      value={block.title}
                      onChange={(event) => updateDraft(block.id, { title: event.target.value })}
                      aria-label="عنوان بلوک"
                      placeholder="عنوان"
                      maxLength={80}
                    />
                    <select
                      className="rhythm-input rhythm-edit-kind"
                      value={block.kind}
                      onChange={(event) =>
                        updateDraft(block.id, { kind: event.target.value as RhythmKind })
                      }
                      aria-label="نوع بلوک"
                    >
                      {rhythmKinds.map((kind) => (
                        <option key={kind} value={kind}>
                          {rhythmKindLabels[kind]}
                        </option>
                      ))}
                    </select>
                    <div className="rhythm-edit-times" dir="ltr">
                      <input
                        type="time"
                        className="rhythm-input"
                        value={toTimeInput(block.start)}
                        min={toTimeInput(dayStart)}
                        max={toTimeInput(dayEnd)}
                        step={300}
                        onChange={(event) => {
                          const value = fromTimeInput(event.target.value)
                          if (value != null) updateDraft(block.id, { start: value })
                        }}
                        aria-label="ساعت شروع"
                      />
                      <span aria-hidden="true">—</span>
                      <input
                        type="time"
                        className="rhythm-input"
                        value={toTimeInput(block.end)}
                        min={toTimeInput(dayStart)}
                        max={toTimeInput(dayEnd)}
                        step={300}
                        onChange={(event) => {
                          const value = fromTimeInput(event.target.value)
                          if (value != null) updateDraft(block.id, { end: value })
                        }}
                        aria-label="ساعت پایان"
                      />
                    </div>
                    <button
                      type="button"
                      className="rhythm-edit-remove"
                      onClick={() => removeDraft(block.id)}
                      aria-label={`حذف ${block.title || 'بلوک'}`}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>

              {gapError ? (
                <p className="rhythm-error" role="alert">
                  {gapError}
                </p>
              ) : null}

              {draftIssues.length > 0 ? (
                <ul className="rhythm-errors" role="alert">
                  {draftIssues.map((issue, index) => (
                    <li key={`${index}-${issue}`}>{issue}</li>
                  ))}
                </ul>
              ) : null}

              <div className="rhythm-editor__actions">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={draftIssues.length > 0}
                >
                  ذخیرهٔ برنامه
                </button>
                <button type="button" className="btn btn--glass" onClick={addDraft}>
                  افزودن بلوک
                </button>
                <button type="button" className="btn btn--glass" onClick={resetDrafts}>
                  بازگشت به پیش‌فرض
                </button>
                <button
                  type="button"
                  className="btn btn--glass rhythm-editor__cancel"
                  onClick={closeEditor}
                >
                  انصراف
                </button>
              </div>
            </form>
          ) : (
            <ol className="rhythm-items">
              {blocks.map((block) => {
                const done = doneIds.has(block.id)
                const active = current?.id === block.id
                const past = minute != null && block.end <= minute
                const remaining = active && minute != null ? block.end - minute : 0
                const elapsed =
                  active && minute != null
                    ? ((minute - block.start) / (block.end - block.start)) * 100
                    : 0
                return (
                  <li
                    key={block.id}
                    id={`rhythm-block-${block.id}`}
                    className="rhythm-item"
                    data-kind={block.kind}
                    data-active={active}
                    data-done={done}
                    data-past={past}
                  >
                    <button
                      type="button"
                      className="rhythm-item__check"
                      aria-pressed={done}
                      aria-label={`${done ? 'برداشتن تیک' : 'تیک زدن'}: ${block.title}`}
                      onClick={() => toggleCheck(block.id)}
                      disabled={!now}
                    >
                      <CheckIcon />
                    </button>

                    <div className="rhythm-item__body">
                      <div className="rhythm-item__head">
                        <h3 className="rhythm-item__title">{block.title}</h3>
                        {active ? (
                          <span className="rhythm-item__badge">
                            الان · {formatDuration(remaining)} مانده
                          </span>
                        ) : null}
                      </div>
                      <div className="rhythm-item__meta">
                        <span dir="ltr">
                          {formatMinutes(block.start)} — {formatMinutes(block.end)}
                        </span>
                        <span>{rhythmKindLabels[block.kind]}</span>
                        <span>{formatDuration(block.end - block.start)}</span>
                        {done ? <span className="rhythm-item__done">تیک خورده</span> : null}
                      </div>
                      {active ? (
                        <div className="rhythm-item__progress" aria-hidden="true">
                          <span
                            style={{
                              width: `${Math.min(100, Math.max(0, elapsed))}%`
                            }}
                          />
                        </div>
                      ) : null}
                      {block.detail ? (
                        <p className="rhythm-item__detail">{block.detail}</p>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
        </section>

        <aside className="rhythm-side">
          <section className="rhythm-history glass" aria-labelledby="rhythm-history-title">
            <div className="rhythm-section-head">
              <h2 id="rhythm-history-title" className="rhythm-section-title">
                دو هفتهٔ اخیر
              </h2>
              <span className="rhythm-section-note">
                {now ? `زنجیره: ${faDigits(streak)} روز` : '…'}
              </span>
            </div>

            <div className="rhythm-history__strip">
              {history.map((day) => (
                <div
                  key={day.key}
                  className="rhythm-history__day"
                  data-filled={day.count > 0}
                  data-kept={day.kept}
                  data-today={day.today}
                  title={`${formatLongDate(day.date)} · ${faDigits(day.count)} از ${faDigits(
                    total
                  )}`}
                >
                  <span className="rhythm-history__col">
                    <span
                      className="rhythm-history__fill"
                      style={{ height: `${Math.round(day.ratio * 100)}%` }}
                    />
                  </span>
                  <span className="rhythm-history__label">{weekdayInitial(day.date)}</span>
                </div>
              ))}
            </div>

            <p className="rhythm-history__foot">
              زنجیره یعنی روزهای پیوسته‌ای که دست‌کم {faDigits(needForDay(total))} بلوک (نصف
              برنامه) تیک خورده باشد. امروزِ نیمه‌کاره زنجیره را نمی‌شکند.
            </p>
          </section>

          <section className="rhythm-journal glass" aria-labelledby="rhythm-journal-title">
            <div className="rhythm-section-head">
              <h2 id="rhythm-journal-title" className="rhythm-section-title">
                یادداشت امروز
              </h2>
              {now ? (
                <span className="rhythm-section-note">{formatLongDate(now)}</span>
              ) : null}
            </div>
            <textarea
              className="rhythm-journal__input"
              value={todayKey ? state.notes[todayKey] ?? '' : ''}
              onChange={(event) => updateNote(event.target.value)}
              disabled={!now}
              rows={4}
              maxLength={600}
              placeholder="چه چیزی امروز جواب داد؟ کجا از ریتم بیرون زدی؟"
              aria-label="یادداشت امروز"
            />
            <p className="rhythm-journal__hint">
              فقط روی همین مرورگر ذخیره می‌شود؛ بازآوردنش با توست.
            </p>
          </section>
        </aside>
      </div>

      <section className="section" aria-labelledby="practices-title">
        <div className="section__head">
          <h2 id="practices-title" className="section__title">
            چهار تکرار روز
          </h2>
        </div>

        <div className="practice-grid">
          {practices.map((practice) => {
            const activeWindow =
              minute == null ? null : activePracticeWindow(practice, minute)
            return (
              <article
                key={practice.key}
                className="practice glass"
                data-key={practice.key}
                data-active={Boolean(activeWindow)}
              >
                <div className="practice__top">
                  <span className="practice__window" dir="ltr">
                    {practice.window}
                  </span>
                  {activeWindow && minute != null ? (
                    <span className="practice__badge">
                      {practice.key === 'fasting' ? 'در روزه' : 'الان'} ·{' '}
                      {formatDurationShort(activeWindow.to - minute)} مانده
                    </span>
                  ) : null}
                </div>
                <h3 className="practice__title">{practice.title}</h3>
                <p className="practice__line">{practice.line}</p>
                <p className="practice__detail">{practice.detail}</p>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
