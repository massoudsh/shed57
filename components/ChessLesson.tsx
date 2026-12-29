'use client'

import { useEffect, useMemo, useState } from 'react'
import { faDigits } from '@/lib/persian'
import {
  CHESS_CATEGORIES,
  CHESS_CATEGORY_LABELS,
  CHESS_LESSONS,
  CHESS_LESSON_COUNT,
  type ChessCategory,
  type ChessFrame,
  type ChessLesson as ChessLessonData
} from '@/lib/chess'

const STORAGE_KEY = 'noqte:chess:done'
const PLAY_STEP_MS = 1300

type DoneMap = Record<string, boolean>
type PickedMap = Record<string, number>
type FilterKey = 'all' | ChessCategory

const PIECES: Record<string, string> = {
  K: '♔',
  Q: '♕',
  R: '♖',
  B: '♗',
  N: '♘',
  P: '♙',
  k: '♚',
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟'
}

const FILES = 'abcdefgh'

type Cell = string | null

function parseFen(fen: string): Cell[][] {
  const rows = fen.split(' ')[0].split('/')
  const board: Cell[][] = []
  for (const row of rows) {
    const cells: Cell[] = []
    for (const symbol of row) {
      if (symbol >= '1' && symbol <= '8') {
        const count = Number(symbol)
        for (let index = 0; index < count; index += 1) cells.push(null)
      } else {
        cells.push(PIECES[symbol] ? symbol : null)
      }
    }
    while (cells.length < 8) cells.push(null)
    board.push(cells.slice(0, 8))
  }
  while (board.length < 8) board.push(Array<Cell>(8).fill(null))
  return board
}

/** Line/row helpers for the board grid: row 0 is rank 8, column 0 is file a. */
function squareIndexOf(row: number, column: number): number {
  return (7 - row) * 8 + column
}

function frameNote(frame: ChessFrame, fallback: string): string {
  return frame.note || fallback
}

export function ChessLesson() {
  const [activeCategory, setActiveCategory] = useState<FilterKey>('all')
  const [activeId, setActiveId] = useState<string>(CHESS_LESSONS[0]?.id ?? '')
  const [frameIndex, setFrameIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [picked, setPicked] = useState<PickedMap>({})
  const [done, setDone] = useState<DoneMap>({})
  const [ready, setReady] = useState(false)

  const lessons = useMemo(
    () =>
      activeCategory === 'all'
        ? CHESS_LESSONS
        : CHESS_LESSONS.filter((lesson) => lesson.category === activeCategory),
    [activeCategory]
  )

  const active = useMemo<ChessLessonData | undefined>(
    () => CHESS_LESSONS.find((lesson) => lesson.id === activeId) ?? CHESS_LESSONS[0],
    [activeId]
  )

  const activeNumber = active
    ? CHESS_LESSONS.findIndex((lesson) => lesson.id === active.id) + 1
    : 0

  const frameCount = active?.frames.length ?? 0
  const safeFrameIndex = Math.min(frameIndex, Math.max(frameCount - 1, 0))
  const frame = active?.frames[safeFrameIndex]
  const lastFrame = active?.frames[frameCount - 1]

  const doneCount = useMemo(
    () => CHESS_LESSONS.filter((lesson) => done[lesson.id]).length,
    [done]
  )
  const percent = CHESS_LESSON_COUNT
    ? Math.round((doneCount / CHESS_LESSON_COUNT) * 100)
    : 0

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') {
          const next: DoneMap = {}
          for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
            if (value === true) next[key] = true
          }
          setDone(next)
        }
      }
    } catch {
      // Storage unavailable; progress still works for this visit.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done))
    } catch {
      // Ignore quota / privacy-mode errors.
    }
  }, [done, ready])

  // Auto-play steps through the moves, then stops on the final position.
  useEffect(() => {
    if (!playing || !active) return
    if (safeFrameIndex >= active.frames.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => {
      setFrameIndex((previous) => Math.min(previous + 1, active.frames.length - 1))
    }, PLAY_STEP_MS)
    return () => window.clearTimeout(timer)
  }, [playing, safeFrameIndex, active])

  if (!active) return null

  const board = parseFen(frame?.fen ?? active.frames[0]?.fen ?? '')
  const lastFrom = frame?.from
  const lastTo = frame?.to
  const isStart = safeFrameIndex === 0
  const isLast = safeFrameIndex >= frameCount - 1
  const choice = picked[active.id]
  const answeredCorrectly = choice === active.quiz.answer
  const isDone = Boolean(done[active.id])

  const selectLesson = (id: string) => {
    setActiveId(id)
    setFrameIndex(0)
    setPlaying(false)
  }

  const chooseCategory = (category: FilterKey) => {
    setActiveCategory(category)
    if (category === 'all' || active.category === category) return
    const first = CHESS_LESSONS.find((lesson) => lesson.category === category)
    if (first) selectLesson(first.id)
  }

  const goToFrame = (index: number) => {
    const next = Math.max(0, Math.min(index, frameCount - 1))
    setFrameIndex(next)
    setPlaying(false)
  }

  const togglePlay = () => {
    if (playing) {
      setPlaying(false)
      return
    }
    if (isLast) {
      setFrameIndex(0)
    }
    setPlaying(true)
  }

  const toggleDone = () => {
    setDone((previous) => {
      const next = { ...previous }
      if (next[active.id]) delete next[active.id]
      else next[active.id] = true
      return next
    })
  }

  const chooseOption = (index: number) => {
    setPicked((previous) => ({ ...previous, [active.id]: index }))
    if (index === active.quiz.answer) {
      setDone((previous) => (previous[active.id] ? previous : { ...previous, [active.id]: true }))
    }
  }

  const nextLessonId = (() => {
    const index = lessons.findIndex((lesson) => lesson.id === active.id)
    if (lessons.length < 2) return undefined
    const next = lessons[(index + 1) % lessons.length]
    return next && next.id !== active.id ? next.id : undefined
  })()

  return (
    <section id="chess" className="rama-chess glass" aria-labelledby="rama-chess-title">
      <div className="rama-chess__intro">
        <figure className="rama-chess__figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/rama/chess-boy.jpg"
            alt="پسر برتر پشت یک میز چوبی کوتاه نشسته و شطرنج چوبی بزرگی را برای آموزش باز کرده است"
            width={2560}
            height={1440}
            loading="lazy"
            decoding="async"
          />
          <span className="rama-chess__chip">پسر برتر · معلم شطرنج</span>
          <figcaption>هر درس را او قدم‌به‌قدم توضیح می‌دهد؛ تو فقط حرکت‌ها را دنبال کن.</figcaption>
        </figure>

        <div className="rama-chess__copy">
          <span className="eyebrow">۳۰ حرکت مهم دنیای شطرنج</span>
          <h2 id="rama-chess-title" className="rama-chess__title">
            شطرنج با پسر برتر
          </h2>
          <p className="rama-chess__lede">
            پسر برتر روی میز چوبی‌اش نشسته و سی درس کوتاه و تعاملی چیده است: از گشایش‌های بزرگ
            تا تاکتیک‌های ناب، مات‌های تماشایی، فداکاری‌های جسورانه و تکنیک‌های آخر بازی. هر درس
            با یک تختهٔ زنده، حرکت‌های شماره‌دار، نکتهٔ پسر برتر و یک پرسش کوتاه همراه است.
          </p>

          <div className="rama-chess__progress" aria-live="polite">
            <div className="rama-chess__progress-head">
              <span>
                {faDigits(doneCount)} از {faDigits(CHESS_LESSON_COUNT)} درس آموخته شد
              </span>
              <span>{faDigits(percent)}٪</span>
            </div>
            <div
              className="rama-chess__progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              aria-label="پیشرفت یادگیری شطرنج"
            >
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="rama-chess__browser">
        <div className="rama-chess__filters" role="group" aria-label="دسته‌بندی درس‌ها">
          <button
            type="button"
            className="chess-filter"
            aria-pressed={activeCategory === 'all'}
            onClick={() => chooseCategory('all')}
          >
            همه
            <span className="chess-filter__count">{faDigits(CHESS_LESSON_COUNT)}</span>
          </button>
          {CHESS_CATEGORIES.map((category) => {
            const count = CHESS_LESSONS.filter(
              (lesson) => lesson.category === category.key
            ).length
            return (
              <button
                key={category.key}
                type="button"
                className="chess-filter"
                aria-pressed={activeCategory === category.key}
                title={category.hint}
                onClick={() => chooseCategory(category.key)}
              >
                <span aria-hidden="true">{category.glyph}</span>
                {category.label}
                <span className="chess-filter__count">{faDigits(count)}</span>
              </button>
            )
          })}
        </div>

        <ol className="rama-chess__list" aria-label="فهرست درس‌های شطرنج">
          {lessons.map((lesson) => {
            const number = CHESS_LESSONS.findIndex((item) => item.id === lesson.id) + 1
            const selected = lesson.id === active.id
            return (
              <li key={lesson.id}>
                <button
                  type="button"
                  className="chess-card"
                  aria-current={selected ? 'true' : undefined}
                  data-done={done[lesson.id] ? 'true' : undefined}
                  onClick={() => selectLesson(lesson.id)}
                >
                  <span className="chess-card__num" aria-hidden="true">
                    {faDigits(String(number).padStart(2, '0'))}
                  </span>
                  <span className="chess-card__body">
                    <span className="chess-card__title">{lesson.title}</span>
                    <span className="chess-card__meta">
                      {lesson.glyph} {CHESS_CATEGORY_LABELS[lesson.category]}
                    </span>
                  </span>
                  {done[lesson.id] ? (
                    <span className="chess-card__check" aria-label="آموخته شد">
                      ✓
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <article className="rama-chess__lesson" aria-labelledby="chess-lesson-title">
        <header className="chess-lesson__head">
          <span className="chess-lesson__kicker">
            <span className="chess-lesson__num" aria-hidden="true">
              {faDigits(String(activeNumber).padStart(2, '0'))}
            </span>
            {CHESS_CATEGORY_LABELS[active.category]}
            {active.mate ? ' · پایان با مات' : ''}
          </span>
          <h3 id="chess-lesson-title" className="chess-lesson__title">
            {active.title}
          </h3>
          <p className="chess-lesson__english">
            <span aria-hidden="true">{active.glyph}</span> {active.english}
          </p>
          <p className="chess-lesson__intro">{active.intro}</p>
        </header>

        <div className="chess-workbench">
          <div className="chess-board-column">
            <div
              className="chess-board"
              role="img"
              aria-label={
                isStart
                  ? `موقعیت آغاز درس ${active.title}`
                  : `موقعیت شطرنج پس از حرکت ${lastFrame && safeFrameIndex === frameCount - 1 ? lastFrame.san ?? '' : frame?.san ?? ''}`
              }
            >
              {board.map((row, rowIndex) =>
                row.map((cell, columnIndex) => {
                  const index = squareIndexOf(rowIndex, columnIndex)
                  const highlighted = index === lastFrom || index === lastTo
                  const light = (rowIndex + columnIndex) % 2 === 0
                  const isWhitePiece = cell ? cell === cell.toUpperCase() : false
                  const showRank = columnIndex === 0
                  const showFile = rowIndex === 7
                  return (
                    <span
                      key={`${rowIndex}-${columnIndex}`}
                      className="chess-square"
                      data-tone={light ? 'light' : 'dark'}
                      data-last={highlighted ? 'true' : undefined}
                    >
                      {showRank ? (
                        <span className="chess-square__coord chess-square__coord--rank" aria-hidden="true">
                          {faDigits(8 - rowIndex)}
                        </span>
                      ) : null}
                      {cell ? (
                        <span
                          className="chess-piece"
                          data-color={isWhitePiece ? 'white' : 'black'}
                          aria-hidden="true"
                        >
                          {PIECES[cell]}
                        </span>
                      ) : null}
                      {showFile ? (
                        <span className="chess-square__coord chess-square__coord--file" aria-hidden="true">
                          {FILES[columnIndex]}
                        </span>
                      ) : null}
                    </span>
                  )
                })
              )}
            </div>

            <div className="chess-controls">
              <button
                type="button"
                className="chess-btn"
                onClick={() => goToFrame(safeFrameIndex - 1)}
                disabled={isStart}
              >
                <span aria-hidden="true">→</span> عقب
              </button>
              <button
                type="button"
                className="chess-btn chess-btn--primary"
                onClick={togglePlay}
                aria-pressed={playing}
              >
                {playing ? 'توقف' : isLast ? 'پخش دوباره' : 'پخش'}
              </button>
              <button
                type="button"
                className="chess-btn"
                onClick={() => goToFrame(safeFrameIndex + 1)}
                disabled={isLast}
              >
                جلو <span aria-hidden="true">←</span>
              </button>
              <span className="chess-step" aria-live="polite">
                {isStart
                  ? 'موقعیت آغاز'
                  : `حرکت ${faDigits(safeFrameIndex)} از ${faDigits(Math.max(frameCount - 1, 0))}`}
              </span>
            </div>
          </div>

          <div className="chess-panel">
            {active.frames.length > 1 ? (
              <div className="chess-moves" role="group" aria-label="حرکت‌های درس">
                {active.frames.slice(1).map((moveFrame, index) => {
                  const stepIndex = index + 1
                  return (
                    <button
                      key={`${moveFrame.san ?? 'move'}-${stepIndex}`}
                      type="button"
                      className="chess-move"
                      aria-current={stepIndex === safeFrameIndex ? 'step' : undefined}
                      onClick={() => goToFrame(stepIndex)}
                      title={frameNote(moveFrame, '')}
                    >
                      <span className="chess-move__num" aria-hidden="true">
                        {faDigits(stepIndex)}
                      </span>
                      <span className="chess-move__san" dir="ltr">
                        {moveFrame.san}
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : null}

            <p className="chess-note">
              {frame ? frameNote(frame, active.intro) : active.intro}
            </p>

            <div className="chess-coach">
              <div className="chess-coach__box">
                <span className="chess-coach__label">ایدهٔ اصلی</span>
                <p>{active.idea}</p>
              </div>
              <div className="chess-coach__box chess-coach__box--tip">
                <span className="chess-coach__label">نکتهٔ پسر برتر</span>
                <p>{active.tip}</p>
              </div>
            </div>

            <div className="chess-quiz">
              <span className="chess-quiz__label">پرسش کوتاه</span>
              <p className="chess-quiz__question">{active.quiz.q}</p>
              <div className="chess-quiz__options">
                {active.quiz.options.map((option, index) => {
                  const pickedOption = choice === index
                  const correctOption =
                    choice !== undefined && index === active.quiz.answer && answeredCorrectly
                  return (
                    <button
                      key={option}
                      type="button"
                      className="chess-quiz__option"
                      aria-pressed={pickedOption}
                      dir="auto"
                      data-correct={correctOption ? 'true' : undefined}
                      data-wrong={pickedOption && !answeredCorrectly ? 'true' : undefined}
                      onClick={() => chooseOption(index)}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
              {choice !== undefined ? (
                <p
                  className="chess-quiz__feedback"
                  data-correct={answeredCorrectly ? 'true' : undefined}
                  aria-live="polite"
                >
                  {answeredCorrectly
                    ? `درست است! ${active.quiz.explain}`
                    : 'نه هنوز؛ یک بار دیگر به تخته نگاه کن و گزینهٔ دیگری را امتحان کن.'}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <footer className="chess-lesson__foot">
          <button
            type="button"
            className="chess-btn chess-btn--done"
            aria-pressed={isDone}
            onClick={toggleDone}
          >
            {isDone ? '✓ آموخته شد' : 'علامت بزن: آموختم'}
          </button>
          {nextLessonId ? (
            <button
              type="button"
              className="chess-btn chess-btn--ghost"
              onClick={() => selectLesson(nextLessonId)}
            >
              درس بعدی <span aria-hidden="true">←</span>
            </button>
          ) : null}
        </footer>
      </article>
    </section>
  )
}
