'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { faDigits } from '@/lib/persian'

const CIRCUIT_TASKS = [
  { key: 'write', label: 'نوشتن', kicker: 'کارِ عمیق', hint: 'سه پاراگرافِ گزارش' },
  { key: 'inbox', label: 'پیام‌ها', kicker: 'کارِ سطحی', hint: 'چند جوابِ کوتاه' },
  { key: 'search', label: 'جست‌وجو', kicker: 'ورودیِ تازه', hint: 'پیدا کردنِ یک منبع' }
] as const

type TaskKey = (typeof CIRCUIT_TASKS)[number]['key']

type Ghost = { id: number; key: TaskKey }

const DURATIONS = [15, 25, 40, 50] as const
const DEFAULT_MINUTES = 25
const MAX_THOUGHTS = 24
const LOCK_STORAGE_KEY = 'noqte:attention:lock'

function labelFor(key: TaskKey): string {
  return CIRCUIT_TASKS.find((item) => item.key === key)?.label ?? ''
}

function clockText(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds)
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${faDigits(String(minutes).padStart(2, '0'))}:${faDigits(String(seconds).padStart(2, '0'))}`
}

export function AttentionField() {
  // ── مدار توجه: هزینهٔ جابه‌جایی و بازمانده ──────────────────────────────
  const [task, setTask] = useState<TaskKey>('write')
  const [switches, setSwitches] = useState(0)
  const [residue, setResidue] = useState(0)
  const [breaths, setBreaths] = useState(0)
  const [ghosts, setGhosts] = useState<Ghost[]>([])
  const ghostSeq = useRef(0)

  const activeTask = CIRCUIT_TASKS.find((item) => item.key === task) ?? CIRCUIT_TASKS[0]
  const clarity = Math.max(0, 100 - residue)
  const hasResidue = residue > 0

  useEffect(() => {
    if (!hasResidue) return
    const id = window.setInterval(() => {
      setResidue((previous) => Math.max(0, previous - 1))
    }, 2500)
    return () => window.clearInterval(id)
  }, [hasResidue])

  useEffect(() => {
    if (residue === 0 && ghosts.length > 0) setGhosts([])
  }, [residue, ghosts.length])

  const switchTask = (next: TaskKey) => {
    if (next === task) return
    ghostSeq.current += 1
    const leftId = ghostSeq.current
    const cost = 18 + Math.min(12, switches * 2)
    setGhosts((previous) => [{ id: leftId, key: task }, ...previous].slice(0, 3))
    setResidue((previous) => Math.min(100, previous + cost))
    setSwitches((previous) => previous + 1)
    setTask(next)
  }

  const breathe = () => {
    setResidue((previous) => Math.max(0, previous - 14))
    setBreaths((previous) => previous + 1)
  }

  const resetCircuit = () => {
    setTask('write')
    setSwitches(0)
    setResidue(0)
    setBreaths(0)
    setGhosts([])
  }

  const circuitStatus =
    residue === 0
      ? 'قاب روشن است؛ نور تقریباً همه روی همین کار جمع شده.'
      : residue <= 24
        ? 'هنوز کمی از نور در راه جا مانده؛ چند لحظه ماندن یا یک «نفسِ برگشت» آن را جمع می‌کند.'
        : residue <= 55
          ? 'بخشی از ذهن هنوز روی کارِ قبلی است. تا وقتی این ته‌نشین نرفته، جابه‌جاییِ بعدی فقط انرژی می‌سوزاند.'
          : 'قاب تقریباً تاریک است؛ نور بین چند کار پخش شده. یک کار را نگه دار و بقیه را بگذار برای بعد.'

  // ── قفل توجه: تایمر تک‌کاره و پارکینگ فکرها ─────────────────────────────
  const [lockTask, setLockTask] = useState('')
  const [minutes, setMinutes] = useState<number>(DEFAULT_MINUTES)
  const [secondsLeft, setSecondsLeft] = useState<number>(DEFAULT_MINUTES * 60)
  const [running, setRunning] = useState(false)
  const [thoughts, setThoughts] = useState<string[]>([])
  const [thought, setThought] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LOCK_STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') {
          const record = parsed as Record<string, unknown>
          if (typeof record.task === 'string') setLockTask(record.task.slice(0, 90))
          if (
            typeof record.minutes === 'number' &&
            (DURATIONS as readonly number[]).includes(record.minutes)
          ) {
            setMinutes(record.minutes)
            setSecondsLeft(record.minutes * 60)
          }
          if (Array.isArray(record.thoughts)) {
            const list = record.thoughts
              .filter((item): item is string => typeof item === 'string')
              .map((item) => item.slice(0, 160))
              .slice(0, MAX_THOUGHTS)
            setThoughts(list)
          }
        }
      }
    } catch {
      // Storage unavailable; the lock still works for this visit.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(
        LOCK_STORAGE_KEY,
        JSON.stringify({ task: lockTask, minutes, thoughts })
      )
    } catch {
      // Ignore quota / privacy-mode errors.
    }
  }, [lockTask, minutes, thoughts, ready])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (running && secondsLeft === 0) setRunning(false)
  }, [running, secondsLeft])

  const totalSeconds = minutes * 60
  const progress = totalSeconds
    ? Math.min(100, Math.max(0, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100)))
    : 0

  const chooseDuration = (next: number) => {
    setRunning(false)
    setMinutes(next)
    setSecondsLeft(next * 60)
  }

  const toggleTimer = () => {
    if (running) {
      setRunning(false)
      return
    }
    if (secondsLeft === 0) setSecondsLeft(totalSeconds)
    setRunning(true)
  }

  const resetTimer = () => {
    setRunning(false)
    setSecondsLeft(totalSeconds)
  }

  const addThought = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = thought.trim()
    if (!value || thoughts.length >= MAX_THOUGHTS) return
    setThoughts((previous) => [value, ...previous])
    setThought('')
  }

  const removeThought = (index: number) => {
    setThoughts((previous) => previous.filter((_, itemIndex) => itemIndex !== index))
  }

  const timerStatus =
    secondsLeft === 0
      ? 'بلوک تمام شد. بلند شو، یک نفس بکش و بعد قدمِ بعدی را انتخاب کن.'
      : running
        ? 'قفل بسته است؛ فقط همین یک کار. هر فکرِ مزاحم را ببر به پارکینگ.'
        : secondsLeft < totalSeconds
          ? 'متوقف شده؛ هر وقت آماده بودی از همان‌جا ادامه بده.'
          : `بلوکِ ${faDigits(minutes)} دقیقه‌ای آماده است؛ وقتی خواستی شروع کن.`

  const minutesRemaining = Math.floor(secondsLeft / 60)
  const secondsRemaining = secondsLeft % 60

  const haloStyle = { opacity: 0.18 + (residue / 100) * 0.62 } as CSSProperties

  return (
    <section id="attention" className="attention" aria-labelledby="attention-title">
      <header className="attention__head">
        <span className="eyebrow">مدارِ توجه</span>
        <h2 id="attention-title" className="attention__title">
          چطور نور را روی یک نقطه نگه داریم؟
        </h2>
        <p className="attention__lede">
          یکی از آن چیزهایی که مغز برای هر شیفت‌دادن حساب می‌کند، هزینهٔ عوض‌کردنِ قاب است.
          این‌جا می‌توانی با یک جابه‌جاییِ ساختگی ببینی چه چیزی از کارِ قبلی جا می‌ماند و
          بعد با «قفلِ توجه» یک بلوکِ واقعی را روی یک کار ببندی.
        </p>
      </header>

      <div className="attention__panel glass">
        <h3 className="attention__panel-title">مدارِ توجه</h3>
        <div className="attention-circuit__stats">
          <div className="attention-stat">
            <span className="attention-stat__label">روی این کار</span>
            <strong className="attention-stat__value">{activeTask.label}</strong>
          </div>
          <div className="attention-stat">
            <span className="attention-stat__label">جابه‌جایی</span>
            <strong className="attention-stat__value">{faDigits(switches)}</strong>
          </div>
          <div className="attention-stat">
            <span className="attention-stat__label">بازماندهٔ توجه</span>
            <strong className="attention-stat__value">{faDigits(residue)}٪</strong>
          </div>
          <div className="attention-stat">
            <span className="attention-stat__label">نفسِ برگشت</span>
            <strong className="attention-stat__value">{faDigits(breaths)}</strong>
          </div>
        </div>

        <div className="attention-circuit__meter">
          <div className="attention-circuit__meter-head">
            <span>شفافیتِ قاب</span>
            <span>{faDigits(clarity)} از ۱۰۰</span>
          </div>
          <div
            className="attention-circuit__bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={clarity}
            aria-label="شفافیت قاب؛ هر چه بازمانده کمتر، بالاتر"
          >
            <span style={{ width: `${clarity}%` }} />
          </div>
        </div>

        <div className="attention-circuit__stage">
          <span
            className="attention-circuit__halo"
            aria-hidden="true"
            style={haloStyle}
          />
          <span className="attention-circuit__ring attention-circuit__ring--outer" aria-hidden="true" />
          <span className="attention-circuit__ring attention-circuit__ring--inner" aria-hidden="true" />
          <div className="attention-circuit__frame glass">
            <span className="attention-circuit__kicker">{activeTask.kicker}</span>
            <strong className="attention-circuit__task">{activeTask.label}</strong>
            <span className="attention-circuit__hint">{activeTask.hint}</span>
          </div>
        </div>

        <div className="attention-tasks" role="group" aria-label="انتخاب کار برای شیفت‌دادن توجه">
          {CIRCUIT_TASKS.map((item) => (
            <button
              key={item.key}
              type="button"
              className="attention-task"
              aria-pressed={task === item.key}
              onClick={() => switchTask(item.key)}
            >
              <span className="attention-task__kicker">{item.kicker}</span>
              <strong className="attention-task__label">{item.label}</strong>
              <span className="attention-task__hint">{item.hint}</span>
            </button>
          ))}
        </div>

        <p className="attention-circuit__help">
          روی هر کار بزن تا توجه از قابِ فعلی به آن شیفت کند. کارِ قبلی همان‌جا به‌عنوان
          «بازمانده» می‌ماند و با ماندن روی کارِ تازه آرام‌آرام کم می‌شود؛ «نفسِ برگشت» این
          کار را سریع‌تر می‌کند. هر چه بیشتر پشت سرِ هم شیفت بدهی، هزینه بیشتر جمع می‌شود.
        </p>

        <div className="attention-circuit__ghosts-wrap">
          <span className="attention-circuit__ghosts-label">بازمانده در تهِ ذهن</span>
          {ghosts.length === 0 ? (
            <p className="attention-circuit__ghosts-empty">
              هنوز هیچ قابی را نیمه‌کاره رها نکرده‌ای.
            </p>
          ) : (
            <ul
              className="attention-circuit__ghosts"
              aria-label="بازماندهٔ توجه از کارهای قبلی"
            >
              {ghosts.map((ghost) => (
                <li key={ghost.id} className="attention-ghost">
                  <span>{labelFor(ghost.key)}</span>
                  <em>جا مانده</em>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="attention__actions">
          <button
            type="button"
            className="attention__button"
            onClick={breathe}
            disabled={residue === 0}
          >
            نفسِ برگشت
          </button>
          <button
            type="button"
            className="attention__button attention__button--ghost"
            onClick={resetCircuit}
            disabled={switches === 0 && residue === 0 && breaths === 0}
          >
            از نو
          </button>
          <span className="attention__status" role="status" aria-live="polite">
            {circuitStatus}
          </span>
        </div>
      </div>

      <div className="attention__panel glass" id="attention-lock">
        <h3 className="attention__panel-title">قفلِ توجه</h3>
        <div className="attention-lock__grid">
          <div className="attention-lock__main">
            <label className="attention-field" htmlFor="attention-task">
              <span className="attention-field__label">کارِ این بلوک</span>
              <input
                id="attention-task"
                className="attention-field__input"
                type="text"
                value={lockTask}
                maxLength={90}
                placeholder="مثلاً: نوشتنِ سه پاراگرافِ بخش اول"
                onChange={(event) => setLockTask(event.target.value)}
              />
            </label>
            <div className="attention-durations" role="group" aria-label="طول بلوک">
              {DURATIONS.map((value) => (
                <button
                  key={value}
                  type="button"
                  className="attention-duration"
                  aria-pressed={minutes === value}
                  onClick={() => chooseDuration(value)}
                >
                  {faDigits(value)} دقیقه
                </button>
              ))}
            </div>
            <p className="attention-lock__note">
              یک کارِ مشخص بنویس، طولِ بلوک را انتخاب کن و تا تمام‌شدنش فقط روی همین بمان.
              اگر لازم شد کار را رها کنی، یک جمله بنویس: «قدمِ بعد: ...».
            </p>
          </div>

          <div className="attention-timer">
            <span className="attention-timer__kicker">قفل روی</span>
            <span className="attention-timer__task">
              {lockTask.trim() || 'یک کارِ مشخص'}
            </span>
            <span
              className="attention-timer__clock"
              role="timer"
              dir="ltr"
              aria-label={`${faDigits(minutesRemaining)} دقیقه و ${faDigits(secondsRemaining)} ثانیه مانده`}
            >
              {clockText(secondsLeft)}
            </span>
            <div
              className="attention-timer__bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="پیشرفت بلوک"
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="attention-timer__actions">
              <button type="button" className="attention__button" onClick={toggleTimer}>
                {running
                  ? 'توقفِ موقت'
                  : secondsLeft === 0
                    ? 'یک بلوکِ دیگر'
                    : secondsLeft < totalSeconds
                      ? 'ادامه'
                      : 'شروعِ بلوک'}
              </button>
              <button
                type="button"
                className="attention__button attention__button--ghost"
                onClick={resetTimer}
                disabled={secondsLeft === totalSeconds && !running}
              >
                از نو
              </button>
            </div>
            <p className="attention-timer__status" role="status" aria-live="polite">
              {timerStatus}
            </p>
          </div>
        </div>

        <div className="attention-parking">
          <div className="attention-parking__head">
            <div>
              <span className="attention-parking__kicker">پارکینگِ فکرها</span>
              <p className="attention-parking__lede">
                هر چیزی که وسطِ کار سرک کشید را همین‌جا بنویس تا ذهن مجبور نباشد نگهش دارد.
                بعد از بلوک سراغشان برو.
              </p>
            </div>
            <span className="attention-parking__count">
              {faDigits(thoughts.length)} یادداشت
            </span>
          </div>
          <form className="attention-parking__form" onSubmit={addThought}>
            <label className="sr-only" htmlFor="attention-thought">
              یک فکرِ سرک‌کشیده
            </label>
            <input
              id="attention-thought"
              className="attention-field__input"
              type="text"
              value={thought}
              maxLength={160}
              placeholder="مثلاً: یادم باشد ایمیل را بفرستم"
              onChange={(event) => setThought(event.target.value)}
            />
            <button
              type="submit"
              className="attention__button attention__button--ghost"
              disabled={!thought.trim() || thoughts.length >= MAX_THOUGHTS}
            >
              بگذار در پارکینگ
            </button>
          </form>
          {thoughts.length === 0 ? (
            <p className="attention-parking__empty">هنوز چیزی پارک نشده است.</p>
          ) : (
            <ul className="attention-parking__list" aria-label="فکرهای پارک‌شده">
              {thoughts.map((item, index) => (
                <li key={`${index}-${item}`} className="attention-parking__item">
                  <span>{item}</span>
                  <button
                    type="button"
                    className="attention-parking__remove"
                    aria-label={`پاک کردن: ${item}`}
                    onClick={() => removeThought(index)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <p className="attention__note">
        این دو ابزار برای تمرینِ ساده‌اند، نه درمان. اطلاعاتِ «قفلِ توجه» و پارکینگ فقط در
        همین مرورگر ذخیره می‌شود و جایی فرستاده نمی‌شود.
      </p>
    </section>
  )
}
