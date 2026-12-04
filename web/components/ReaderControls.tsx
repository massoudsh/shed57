'use client'

import { useEffect, useRef, useState } from 'react'
import { BulbIcon } from '@/components/BulbIcon'
import {
  DEFAULT_PREFERENCES,
  PREFS_EVENT,
  readPreferences,
  savePreferences,
  type MotionPref,
  type ReaderLeading,
  type ReaderPreferences,
  type ReaderSize
} from '@/lib/preferences'

const SIZE_OPTIONS: { value: ReaderSize; label: string; sample: string }[] = [
  { value: 's', label: 'کوچک', sample: 'A' },
  { value: 'm', label: 'متعادل', sample: 'A' },
  { value: 'l', label: 'بزرگ', sample: 'A' }
]

const LEADING_OPTIONS: { value: ReaderLeading; label: string }[] = [
  { value: 'tight', label: 'فشرده' },
  { value: 'normal', label: 'معمولی' },
  { value: 'loose', label: 'باز' }
]

const MOTION_OPTIONS: { value: MotionPref; label: string }[] = [
  { value: 'full', label: 'کامل' },
  { value: 'calm', label: 'آرام' }
]

/** Reader comfort popover: text size, line height, and motion, persisted locally. */
export function ReaderControls({ isRTL }: { isRTL: boolean }) {
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState<ReaderPreferences>(DEFAULT_PREFERENCES)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPrefs(readPreferences())
    const sync = (event: Event) => {
      const detail = (event as CustomEvent<ReaderPreferences>).detail
      if (detail) setPrefs(detail)
    }
    window.addEventListener(PREFS_EVENT, sync)
    return () => window.removeEventListener(PREFS_EVENT, sync)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const update = (patch: Partial<ReaderPreferences>) => {
    const next = { ...prefs, ...patch }
    setPrefs(next)
    savePreferences(next)
  }

  return (
    <div className="reader-controls" ref={panelRef}>
      <button
        type="button"
        className="vf-btn vf-btn--ghost vf-btn--sm"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        <BulbIcon name="bulb-book" size={15} />
        {isRTL ? 'خواندن' : 'Reading'}
      </button>

      {open ? (
        <div className="reader-controls__panel" role="dialog" aria-label={isRTL ? 'تنظیمات خواندن' : 'Reading settings'}>
          <fieldset>
            <legend>{isRTL ? 'اندازهٔ متن' : 'Text size'}</legend>
            <div className="reader-controls__row">
              {SIZE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="reader-controls__chip"
                  data-sample={option.value}
                  aria-pressed={prefs.size === option.value}
                  onClick={() => update({ size: option.value })}
                >
                  <span aria-hidden>{option.sample}</span>
                  <span className="reader-controls__chip-label">{option.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{isRTL ? 'فاصلهٔ خطوط' : 'Line spacing'}</legend>
            <div className="reader-controls__row">
              {LEADING_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="reader-controls__chip reader-controls__chip--text"
                  aria-pressed={prefs.leading === option.value}
                  onClick={() => update({ leading: option.value })}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>{isRTL ? 'حرکت پس‌زمینه' : 'Background motion'}</legend>
            <div className="reader-controls__row">
              {MOTION_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="reader-controls__chip reader-controls__chip--text"
                  aria-pressed={prefs.motion === option.value}
                  onClick={() => update({ motion: option.value })}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}
    </div>
  )
}
