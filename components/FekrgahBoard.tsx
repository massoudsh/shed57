'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FekrgahBrain } from '@/components/FekrgahBrain'
import { copyText } from '@/lib/clipboard'
import {
  MAX_THOUGHT_LENGTH,
  addYourReply,
  canAddThought,
  clip,
  createThread,
  decodePayload,
  emptyState,
  encodePayload,
  explainThread,
  formatThoughtTime,
  getStats,
  getThreadThoughts,
  getThreads,
  importTexts,
  loadState,
  moveLabel,
  reflectOnLast,
  saveState,
  starters,
  thinkingLines,
  type FekrgahState
} from '@/lib/fekrgah'
import { faDigits } from '@/lib/persian'

const THINK_MS = 1900

const REPLY_HINTS = [
  'نمی‌دانم؛ فقط همین حس را دارم…',
  'شاید حق با او باشد، ولی دلم قبول نمی‌کند.',
  'نه، ماجرا این نیست؛ چون…',
  'یک چیز دیگر هم هست که نگفته‌ام…'
]

function makeId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
  } catch {
    // Fall through to the timestamp-based id.
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

function prefersReduced(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function roleLabel(role: 'seed' | 'you' | 'other', move?: string): string {
  if (role === 'seed') return 'تو · فکرِ اول'
  if (role === 'you') return 'تو'
  return `هم‌فکر · ${moveLabel(move)}`
}

export function FekrgahBoard() {
  const [state, setState] = useState<FekrgahState>(emptyState)
  const [hydrated, setHydrated] = useState(false)
  const [draft, setDraft] = useState('')
  const [reply, setReply] = useState('')
  const [pendingThread, setPendingThread] = useState<string | null>(null)
  const [lineIndex, setLineIndex] = useState(0)
  const [notice, setNotice] = useState<{ tone: 'ok' | 'warn'; text: string } | null>(null)
  const [arrived, setArrived] = useState<{ text: string; threadId: string } | null>(null)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const bootedRef = useRef(false)
  const noticeTimer = useRef<number | null>(null)
  const threadPanelRef = useRef<HTMLElement | null>(null)
  const replyRef = useRef<HTMLTextAreaElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | null>(null)

  const notify = useCallback((text: string, tone: 'ok' | 'warn' = 'ok') => {
    setNotice({ text, tone })
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current)
    // A notice carrying a URL is a manual-copy fallback; leave it long enough.
    const ttl = tone === 'warn' && /https?:\/\//.test(text) ? 20000 : 4800
    noticeTimer.current = window.setTimeout(() => setNotice(null), ttl)
  }, [])

  // Wake the brain: read the local store and, if the visitor arrived through a
  // shared link, let the arrived thought settle in as a guest thread.
  useEffect(() => {
    // Strict Mode runs mount effects twice in development; boot must happen
    // once or the second pass (with `?f=` already stripped) would overwrite the
    // arrived thought with the pre-import store.
    if (bootedRef.current) return
    bootedRef.current = true
    let loaded = loadState()
    try {
      const params = new URLSearchParams(window.location.search)
      const token = params.get('f')
      if (token) {
        const texts = decodePayload(token)
        if (texts && texts.length) {
          const now = Date.now()
          const next = importTexts(loaded, texts, { now, makeId })
          const arrivedThread = next.activeThreadId
          if (arrivedThread && next !== loaded) {
            loaded = next
            setArrived({ text: texts[0] ?? '', threadId: arrivedThread })
          }
        }
        // Clean the address bar so a refresh is not treated as a new arrival.
        params.delete('f')
        const query = params.toString()
        window.history.replaceState(
          {},
          '',
          `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`
        )
      }
    } catch {
      // A malformed token must never block the board from opening.
    }
    setState(loaded)
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) saveState(state)
  }, [state, hydrated])

  useEffect(() => {
    return () => {
      if (noticeTimer.current) window.clearTimeout(noticeTimer.current)
    }
  }, [])

  // The loop's heartbeat: after a short pause the second mind answers the
  // latest turn. Cancelling (unmount or a cleared thread) cancels the reply.
  useEffect(() => {
    if (!pendingThread) return
    const threadId = pendingThread
    const timer = window.setTimeout(() => {
      setState((prev) => {
        const next = reflectOnLast(prev, threadId, Date.now(), makeId())
        if (next === prev) return prev
        // If the visitor wandered to another thread while the second mind was
        // thinking, let the answer land quietly instead of pulling them back.
        return prev.activeThreadId === threadId
          ? next
          : {
              ...next,
              activeThreadId: prev.activeThreadId,
              activeThoughtId: prev.activeThoughtId
            }
      })
      setPendingThread(null)
      setLineIndex(0)
    }, THINK_MS)
    const rotator = window.setInterval(() => setLineIndex((value) => value + 1), 1500)
    return () => {
      window.clearTimeout(timer)
      window.clearInterval(rotator)
    }
  }, [pendingThread])

  const threads = useMemo(() => getThreads(state.thoughts), [state.thoughts])
  const activeTurns = useMemo(
    () =>
      state.activeThreadId ? getThreadThoughts(state.thoughts, state.activeThreadId) : [],
    [state.thoughts, state.activeThreadId]
  )
  const activeThread = threads.find((thread) => thread.id === state.activeThreadId) ?? null
  const explanation = useMemo(() => explainThread(activeTurns), [activeTurns])
  const stats = useMemo(() => getStats(state.thoughts), [state.thoughts])
  const full = !canAddThought(state)
  const lastRole = activeTurns[activeTurns.length - 1]?.role
  const thinkingHere = Boolean(activeThread && pendingThread === activeThread.id)
  const thinkingLine = thinkingLines[lineIndex % thinkingLines.length] ?? thinkingLines[0] ?? ''
  const hasLetter = Boolean(explanation && activeTurns.some((turn) => turn.role === 'other'))

  const scrollToThread = useCallback(() => {
    const panel = threadPanelRef.current
    if (!panel) return
    panel.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
  }, [])

  const selectThread = (threadId: string, thoughtId?: string) => {
    setState((prev) => {
      const turns = getThreadThoughts(prev.thoughts, threadId)
      if (!turns.length) return prev
      const target =
        (thoughtId && turns.some((turn) => turn.id === thoughtId) ? thoughtId : null) ??
        turns[turns.length - 1]?.id ??
        turns[0]?.id
      if (!target) return prev
      return { ...prev, activeThreadId: threadId, activeThoughtId: target }
    })
    setConfirmId(null)
  }

  const placeThought = () => {
    const text = draft.trim()
    if (!text || pendingThread || !hydrated) return
    if (!canAddThought(state)) {
      notify('مغز پر شده است؛ یکی از فکرهای قدیمی را پاک کن تا جا باز شود.', 'warn')
      return
    }
    const threadId = makeId()
    const seedId = makeId()
    const next = createThread(state, text, { now: Date.now(), threadId, seedId })
    if (next === state) return
    setState(next)
    setDraft('')
    setReply('')
    setConfirmId(null)
    setPendingThread(threadId)
    window.setTimeout(scrollToThread, 80)
  }

  const sendReply = () => {
    const threadId = state.activeThreadId
    const text = reply.trim()
    if (!threadId || !text || pendingThread) return
    const next = addYourReply(state, threadId, text, { now: Date.now(), id: makeId() })
    if (next === state) return
    setState(next)
    setReply('')
    setPendingThread(threadId)
  }

  const resumeReflection = () => {
    const threadId = state.activeThreadId
    if (!threadId || pendingThread || lastRole !== 'you') return
    if (!canAddThought(state)) {
      notify('مغز پر شده است؛ یکی از فکرهای قدیمی را پاک کن تا هم‌فکر جا داشته باشد.', 'warn')
      return
    }
    setPendingThread(threadId)
  }

  const focusReply = () => {
    if (!arrived) return
    selectThread(arrived.threadId)
    window.setTimeout(() => {
      scrollToThread()
      replyRef.current?.focus({ preventScroll: true })
    }, 90)
  }

  const shareThread = async (threadId: string) => {
    const turns = getThreadThoughts(state.thoughts, threadId)
    if (!turns.length || typeof window === 'undefined') return
    const authorTurns = turns.filter((turn) => turn.role !== 'other')
    const guestThread = Boolean(turns[0]?.guest)
    // On a thread that arrived from someone else, the root belongs to them;
    // what travels back is the answer written here.
    const outgoing = (guestThread ? authorTurns.slice(1) : authorTurns).map((turn) => turn.text)
    if (!outgoing.length) {
      notify('این فکر از کسی دیگر رسیده؛ اول جوابش را بنویس تا بتوانی جوابت را پس بفرستی.', 'warn')
      return
    }
    const token = encodePayload(outgoing)
    if (!token) {
      notify('چیزی برای فرستادن نیست.', 'warn')
      return
    }
    const url = `${window.location.origin}/fekrgah?f=${token}`
    const ok = await copyText(url)
    if (ok) {
      notify(
        'لینک کپی شد. هر کسی بازش کند، این فکر در مغزش می‌نشیند، هم‌فکر خودش را پیدا می‌کند و می‌تواند جوابش را هم برایت پس بفرستد.'
      )
    } else {
      notify(`کپی خودکار ممکن نشد؛ این نشانی را دستی کپی کن: ${url}`, 'warn')
    }
  }

  const deleteThread = (threadId: string) => {
    if (confirmId !== threadId) {
      setConfirmId(threadId)
      return
    }
    setState((prev) => {
      const remaining = prev.thoughts.filter((thought) => thought.threadId !== threadId)
      if (remaining.length === prev.thoughts.length) return prev
      const left = getThreads(remaining)
      const nextActive = left.some((thread) => thread.id === prev.activeThreadId)
        ? prev.activeThreadId
        : left[0]?.id ?? null
      const nextTurns = nextActive ? getThreadThoughts(remaining, nextActive) : []
      return {
        thoughts: remaining,
        activeThreadId: nextActive,
        activeThoughtId: nextTurns[nextTurns.length - 1]?.id ?? null
      }
    })
    setConfirmId(null)
    if (pendingThread === threadId) setPendingThread(null)
    if (arrived?.threadId === threadId) setArrived(null)
  }

  const copyLetter = async () => {
    if (!explanation) return
    const ok = await copyText(explanation.fullText)
    notify(ok ? 'نامهٔ فکر کپی شد؛ می‌توانی جایی نگهش داری یا برای کسی بفرستی.' : 'کپی ممکن نشد؛ متن نامه را دستی انتخاب کن.', ok ? 'ok' : 'warn')
  }

  const onComposerKey = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      placeThought()
    }
  }

  const onReplyKey = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      sendReply()
    }
  }

  const nearLimit = draft.length > MAX_THOUGHT_LENGTH * 0.85

  return (
    <div className="fekrgah">
      {notice ? (
        <p className="fekrgah-notice glass" data-tone={notice.tone} role="status" aria-live="polite">
          {notice.text}
        </p>
      ) : null}

      <section className="fekrgah-stage glass" aria-labelledby="fekrgah-stage-title">
        <div className="fekrgah-stage__sky" aria-hidden="true" />
        <FekrgahBrain
          thoughts={state.thoughts}
          activeThreadId={state.activeThreadId}
          activeThoughtId={state.activeThoughtId}
          thinking={Boolean(pendingThread)}
          onSelect={(threadId, thoughtId) => selectThread(threadId, thoughtId)}
        />
        <div className="fekrgah-stage__head">
          <div>
            <span className="fekrgah-stage__kicker">مغزِ فکرگاه</span>
            <h2 id="fekrgah-stage-title" className="fekrgah-stage__title">
              هر نورون، یک فکر
            </h2>
          </div>
          <ul className="fekrgah-stats" aria-label="شمار فکرگاه">
            <li>
              <strong>{faDigits(stats.thoughts)}</strong>
              <span>نورون</span>
            </li>
            <li>
              <strong>{faDigits(stats.loops)}</strong>
              <span>دور هم‌فکر</span>
            </li>
            <li>
              <strong>{faDigits(stats.threads)}</strong>
              <span>فکر</span>
            </li>
          </ul>
        </div>
        <span className="fekrgah-stage__hint">روی هر نورون بزن تا فکرش را باز کنی</span>
        {pendingThread ? (
          <p className="fekrgah-stage__think" role="status" aria-live="polite">
            <span className="fekrgah-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            {thinkingLine}
          </p>
        ) : null}
        {hydrated && stats.thoughts === 0 ? (
          <p className="fekrgah-stage__empty">
            مغز هنوز ساکت است. اولین فکرت را پایین بنویس تا اولین نورون روشن شود.
          </p>
        ) : null}
      </section>

      {arrived ? (
        <section className="fekrgah-arrived glass" aria-label="فکری که رسید">
          <div className="fekrgah-arrived__copy">
            <span className="fekrgah-arrived__label">فکری از بیرون رسید و در مغزت نشست</span>
            <p className="fekrgah-arrived__text">«{clip(arrived.text, 190)}»</p>
            <p className="fekrgah-arrived__note">
              هم‌فکرِ تو هم دارد نگاهش می‌کند. اگر جوابی داری بنویسش؛ همان جواب با یک لینک
              می‌تواند به دست کسی که این فکر را فرستاده برگردد.
            </p>
          </div>
          <div className="fekrgah-arrived__actions">
            <button type="button" className="btn btn--glass" onClick={focusReply}>
              پاسخ به این فکر
            </button>
            <button type="button" className="fekrgah-link" onClick={() => setArrived(null)}>
              بستن
            </button>
          </div>
        </section>
      ) : null}

      <div className="fekrgah-layout">
        <div className="fekrgah-main">
          <section className="fekrgah-card glass fekrgah-composer" aria-labelledby="fekrgah-composer-title">
            <header className="fekrgah-card__head">
              <div>
                <span className="section__kicker">فکرِ تازه</span>
                <h2 id="fekrgah-composer-title" className="fekrgah-card__title">
                  فکرت را اینجا بگذار
                </h2>
              </div>
              <span className="fekrgah-counter" data-warn={nearLimit ? 'true' : 'false'}>
                {faDigits(draft.length)} / {faDigits(MAX_THOUGHT_LENGTH)}
              </span>
            </header>
            <p className="fekrgah-card__lede">
              هر چه در سرت است بنویس؛ لازم نیست مرتب باشد. همین‌که ثبت شد، هم‌فکر می‌نشیند
              روبه‌رویت، جمله را از چند زاویه نگاه می‌کند و یک لایه جلوترش می‌برد.
            </p>
            <textarea
              ref={inputRef}
              className="fekrgah-input"
              value={draft}
              maxLength={MAX_THOUGHT_LENGTH}
              rows={4}
              placeholder="مثلاً: امشب یک فکر اذیتم می‌کند و نمی‌دانم چرا…"
              aria-label="فکرِ تو"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onComposerKey}
              disabled={full || !hydrated}
            />
            <div className="fekrgah-starters" aria-label="شروع‌های پیشنهادی">
              {starters.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  className="fekrgah-starter"
                  disabled={full}
                  onClick={() => {
                    setDraft(starter)
                    inputRef.current?.focus()
                  }}
                >
                  {starter}
                </button>
              ))}
            </div>
            <div className="fekrgah-composer__foot">
              <span className="fekrgah-hint">
                Ctrl + Enter برای فرستادن · فکرها فقط در همین مرورگر می‌مانند
              </span>
              <button
                type="button"
                className="btn fekrgah-submit"
                onClick={placeThought}
                disabled={!draft.trim() || full || !hydrated || pendingThread !== null}
              >
                {pendingThread ? 'دارد فکر می‌کند…' : 'بگذار در فکرگاه'}
              </button>
            </div>
            {full ? (
              <p className="fekrgah-warn">
                مغز پر شده است. یکی از فکرهای قدیمی را از فهرست کنار پاک کن تا جای تازه باز شود.
              </p>
            ) : null}
          </section>

          <section
            ref={threadPanelRef}
            className="fekrgah-card glass fekrgah-thread"
            aria-labelledby="fekrgah-thread-title"
          >
            <header className="fekrgah-card__head">
              <div>
                <span className="section__kicker">حلقهٔ هم‌فکری</span>
                <h2 id="fekrgah-thread-title" className="fekrgah-card__title">
                  آنچه گفتی و آنچه شنیدی
                </h2>
              </div>
              {activeTurns.length ? (
                <span className="fekrgah-counter">
                  {faDigits(Math.max(0, activeTurns.filter((t) => t.role === 'other').length))} دور
                </span>
              ) : null}
            </header>

            {!hydrated ? (
              <p className="fekrgah-empty">مغز دارد بیدار می‌شود…</p>
            ) : !activeThread ? (
              <p className="fekrgah-empty">
                هنوز فکری باز نشده. یک فکر تازه بگذار، یا از فهرست روبه‌رو فکرهای قبلی‌ات را باز کن.
              </p>
            ) : (
              <>
                <ol className="fekrgah-turns">
                  {activeTurns.map((turn) => (
                    <li
                      key={turn.id}
                      className="fekrgah-turn"
                      data-role={turn.role}
                      data-selected={turn.id === state.activeThoughtId ? 'true' : 'false'}
                    >
                      <span className="fekrgah-turn__who">{roleLabel(turn.role, turn.move)}</span>
                      <p className="fekrgah-turn__text">{turn.text}</p>
                      <span className="fekrgah-turn__time">
                        {formatThoughtTime(turn.createdAt)}
                      </span>
                    </li>
                  ))}
                  {thinkingHere ? (
                    <li className="fekrgah-turn fekrgah-turn--pending" data-role="other">
                      <span className="fekrgah-turn__who">هم‌فکر</span>
                      <p className="fekrgah-turn__text" role="status" aria-live="polite">
                        <span className="fekrgah-dots" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        {thinkingLine}
                      </p>
                    </li>
                  ) : null}
                </ol>

                {!thinkingHere && lastRole === 'other' ? (
                  <div className="fekrgah-reply">
                    <div className="fekrgah-hints" aria-label="شروع‌های پاسخ">
                      {REPLY_HINTS.map((hint) => (
                        <button
                          key={hint}
                          type="button"
                          className="fekrgah-starter"
                          onClick={() => {
                            setReply((previous) => (previous.trim() ? `${previous.trim()} ${hint}` : hint))
                            replyRef.current?.focus()
                          }}
                        >
                          {hint}
                        </button>
                      ))}
                    </div>
                    <textarea
                      ref={replyRef}
                      className="fekrgah-input fekrgah-input--reply"
                      value={reply}
                      maxLength={MAX_THOUGHT_LENGTH}
                      rows={2}
                      placeholder="جوابش را بنویس، یا فکر را یک لایه جلوتر ببر…"
                      aria-label="پاسخِ تو"
                      onChange={(event) => setReply(event.target.value)}
                      onKeyDown={onReplyKey}
                      disabled={pendingThread !== null}
                    />
                    <div className="fekrgah-reply__foot">
                      <span className="fekrgah-hint">
                        هر جمله‌ای که اضافه کنی، هم‌فکر دوباره می‌خواندش و حلقه یک دور جلو می‌رود.
                      </span>
                      <button
                        type="button"
                        className="btn fekrgah-submit fekrgah-submit--soft"
                        onClick={sendReply}
                        disabled={!reply.trim() || pendingThread !== null}
                      >
                        ادامه بده
                      </button>
                    </div>
                  </div>
                ) : null}

                {!thinkingHere && lastRole === 'you' ? (
                  <div className="fekrgah-resume">
                    <span className="fekrgah-hint">هم‌فکر هنوز جواب این جمله را نداده است.</span>
                    <button
                      type="button"
                      className="btn fekrgah-submit fekrgah-submit--soft"
                      onClick={resumeReflection}
                    >
                      یک دور دیگر فکر کند
                    </button>
                  </div>
                ) : null}

                <div className="fekrgah-thread__actions">
                  <button
                    type="button"
                    className="fekrgah-link"
                    onClick={() => shareThread(activeThread.id)}
                  >
                    فرستادن این فکر برای کسی
                  </button>
                  <span className="fekrgah-hint">
                    کسی که لینک را باز کند، هم‌فکرِ خودش را دارد و می‌تواند جوابش را برایت پس بفرستد.
                  </span>
                </div>
              </>
            )}
          </section>

          {hydrated && hasLetter && explanation ? (
            <section className="fekrgah-card glass fekrgah-letter" aria-labelledby="fekrgah-letter-title">
              <header className="fekrgah-card__head">
                <div>
                  <span className="section__kicker">نامهٔ فکرگاه</span>
                  <h2 id="fekrgah-letter-title" className="fekrgah-card__title">
                    {explanation.headline}
                  </h2>
                </div>
              </header>
              <p className="fekrgah-letter__restate">{explanation.restatement}</p>
              {explanation.journey.length ? (
                <ol className="fekrgah-journey">
                  {explanation.journey.map((step, index) => (
                    <li key={`${step.label}-${index}`}>
                      <span className="fekrgah-journey__label">{step.label}</span>
                      <span className="fekrgah-journey__text">{step.text}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
              <p className="fekrgah-letter__return">{explanation.returnLine}</p>
              {explanation.themes.length ? (
                <div className="fekrgah-themes" aria-label="نشانه‌های این فکر">
                  {explanation.themes.map((theme) => (
                    <span key={theme} className="fekrgah-tag">
                      {theme}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="fekrgah-letter__foot">
                <span className="fekrgah-hint">
                  این نامه از دلِ همان دورها ساخته شده؛ برای خودت نگهش دار یا برای کسی بفرست که
                  این فکر را می‌شناسد.
                </span>
                <button type="button" className="fekrgah-link" onClick={copyLetter}>
                  کپیِ نامه
                </button>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="fekrgah-side">
          <section className="fekrgah-card glass fekrgah-list" aria-labelledby="fekrgah-list-title">
            <header className="fekrgah-card__head">
              <div>
                <span className="section__kicker">مغزِ تو</span>
                <h2 id="fekrgah-list-title" className="fekrgah-card__title">
                  فکرهایی که این‌جایند
                </h2>
              </div>
              <span className="fekrgah-counter">{faDigits(threads.length)}</span>
            </header>
            {!hydrated ? (
              <p className="fekrgah-empty">…</p>
            ) : threads.length === 0 ? (
              <p className="fekrgah-empty">
                این‌جا خالی است. هر فکری که بگذاری، با اسم و نشانه‌هایش همین‌جا می‌نشیند.
              </p>
            ) : (
              <ul className="fekrgah-thoughts">
                {threads.map((thread) => {
                  const isActive = thread.id === state.activeThreadId
                  return (
                    <li key={thread.id} className="fekrgah-thought" data-active={isActive ? 'true' : 'false'}>
                      <button
                        type="button"
                        className="fekrgah-thought__open"
                        onClick={() => selectThread(thread.id)}
                        aria-current={isActive ? 'true' : undefined}
                      >
                        <span className="fekrgah-thought__meta">
                          {thread.guest ? 'رسیده از بیرون' : 'فکرِ تو'} · {faDigits(thread.count)} نورون
                        </span>
                        <span className="fekrgah-thought__text">{clip(thread.root.text, 92)}</span>
                        <span className="fekrgah-thought__foot">
                          {thread.keywords.slice(0, 2).map((word) => (
                            <span key={word} className="fekrgah-tag">
                              {word}
                            </span>
                          ))}
                          <span className="fekrgah-thought__time">
                            {formatThoughtTime(thread.updatedAt)}
                          </span>
                        </span>
                      </button>
                      <div className="fekrgah-thought__actions">
                        <button
                          type="button"
                          className="fekrgah-mini"
                          onClick={() => shareThread(thread.id)}
                        >
                          فرستادن
                        </button>
                        <button
                          type="button"
                          className="fekrgah-mini fekrgah-mini--danger"
                          data-confirm={confirmId === thread.id ? 'true' : 'false'}
                          onClick={() => deleteThread(thread.id)}
                        >
                          {confirmId === thread.id ? 'مطمئنی؟ پاک کن' : 'پاک کردن'}
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>

          <section className="fekrgah-card glass fekrgah-how" aria-labelledby="fekrgah-how-title">
            <header className="fekrgah-card__head">
              <div>
                <span className="section__kicker">راهنما</span>
                <h2 id="fekrgah-how-title" className="fekrgah-card__title">
                  چطور کار می‌کند؟
                </h2>
              </div>
            </header>
            <ol className="fekrgah-steps">
              <li>
                <strong>بنویس</strong>
                <span>فکرت را همان‌طور که هست بگذار؛ کوتاه یا بلند، مرتب یا نامرتب.</span>
              </li>
              <li>
                <strong>هم‌فکر می‌خواند</strong>
                <span>
                  صدایی دیگر جمله را از چند زاویه نگاه می‌کند: فرضِ پنهان، صدای مخالف، جای فکر در
                  بدن، پیوند با فکرهای قبلی.
                </span>
              </li>
              <li>
                <strong>حلقه می‌چرخد</strong>
                <span>
                  تو جواب می‌دهی، او دوباره می‌خواند؛ هر دور یک نورون تازه روشن می‌شود و فکر به
                  نورون‌های هم‌خانواده‌اش وصل می‌ماند.
                </span>
              </li>
              <li>
                <strong>نامه‌ات را پس می‌گیری</strong>
                <span>
                  آخرِ هر دور، فکرگاه مسیرِ فکرت را به شکل نامه‌ای برمی‌گرداند؛ همان حرف‌ها، این
                  بار از یک قدم عقب‌تر.
                </span>
              </li>
              <li>
                <strong>با کسی قسمت کن</strong>
                <span>
                  لینکِ فکر را می‌فرستی؛ در مغز او هم می‌نشیند، هم‌فکرِ خودش را دارد و جوابش را
                  می‌تواند با یک لینک برایت پس بفرستد.
                </span>
              </li>
            </ol>
            <p className="fekrgah-privacy">
              همه‌چیز فقط در همین مرورگر ذخیره می‌شود. فکرها به جایی فرستاده نمی‌شوند، مگر
              اینکه خودت لینکشان را بفرستی.
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}
