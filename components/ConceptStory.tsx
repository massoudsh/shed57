'use client'

import { useCallback, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { ConceptStoryBeat } from '@/lib/concept-types'
import { faDigits } from '@/lib/persian'

interface ConceptStoryProps {
  title?: string
  kicker?: string
  beats: ConceptStoryBeat[]
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function ConceptStory({ title, kicker, beats }: ConceptStoryProps) {
  const [index, setIndex] = useState(0)
  const total = beats.length

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return
      setIndex(((next % total) + total) % total)
    },
    [total]
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  if (total === 0) return null

  const beat = beats[index]
  const isLast = index === total - 1

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    // RTL reading: the left arrow moves forward, the right arrow moves back.
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      next()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      prev()
    } else if (event.key === 'Home') {
      event.preventDefault()
      goTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goTo(total - 1)
    }
  }

  return (
    <section
      id="story"
      className="concept-story"
      aria-labelledby="concept-story-title"
      onKeyDown={onKeyDown}
    >
      <header className="concept-story__head">
        <div>
          <span className="eyebrow">{kicker ?? 'روایت کوتاه'}</span>
          <h2 id="concept-story-title" className="concept-story__title">
            {title ?? 'این مفهوم را پرده‌به‌پرده بخوان'}
          </h2>
        </div>
        <span className="concept-story__count" aria-live="polite">
          {faDigits(pad(index + 1))}
          <span aria-hidden="true"> / </span>
          <span className="sr-only">از</span>
          {faDigits(pad(total))}
        </span>
      </header>

      <ol className="concept-story__progress" aria-label="پرده‌های روایت">
        {beats.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              className="concept-story__segment"
              data-state={i < index ? 'past' : i === index ? 'current' : 'upcoming'}
              aria-label={`پردهٔ ${faDigits(i + 1)}: ${item.title}`}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => goTo(i)}
            >
              <span className="concept-story__segment-fill" />
            </button>
          </li>
        ))}
      </ol>

      <div className="concept-story__stage" aria-live="polite">
        <div className="concept-story__beat" key={index}>
          <span className="concept-story__num" aria-hidden="true">
            {faDigits(pad(index + 1))}
          </span>
          <h3 className="concept-story__beat-title">{beat.title}</h3>
          <p className="concept-story__beat-text">{beat.text}</p>
        </div>
      </div>

      <footer className="concept-story__controls">
        <button
          type="button"
          className="concept-story__nav"
          onClick={prev}
          disabled={index === 0}
        >
          <span aria-hidden="true">→</span>
          قبلی
        </button>

        <ol className="concept-story__dots" aria-label="پرده‌ها">
          {beats.map((item, i) => (
            <li key={item.title}>
              <button
                type="button"
                className="concept-story__dot"
                data-state={i === index ? 'current' : i < index ? 'past' : 'upcoming'}
                aria-label={`رفتن به پردهٔ ${faDigits(i + 1)}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            </li>
          ))}
        </ol>

        <button
          type="button"
          className="concept-story__nav"
          data-kind={isLast ? 'restart' : 'next'}
          onClick={isLast ? () => goTo(0) : next}
        >
          {isLast ? 'از اول' : 'بعدی'}
          <span aria-hidden="true">{isLast ? '↺' : '←'}</span>
        </button>
      </footer>
    </section>
  )
}
