'use client'

import { useEffect, useState } from 'react'
import type { Heading } from '@/lib/reading'

interface ReadingProgressProps {
  headings: Heading[]
  lang?: 'fa' | 'en'
}

/**
 * Thin progress bar pinned under the header plus an optional heading outline.
 * Mirrors the reading affordances of Medium/Ghost without extra dependencies.
 */
export function ReadingProgress({ headings, lang = 'fa' }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0
      setProgress(Math.min(100, Math.max(0, ratio * 100)))

      if (!headings.length) return
      let current = headings[0].id
      for (const heading of headings) {
        const element = document.getElementById(heading.id)
        if (element && element.getBoundingClientRect().top <= 120) current = heading.id
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [headings])

  return (
    <>
      <div
        className="reading-progress"
        role="progressbar"
        aria-label={lang === 'fa' ? 'پیشرفت مطالعه' : 'Reading progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <span className="reading-progress__bar" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      {headings.length > 1 ? (
        <nav className="reading-toc" aria-label={lang === 'fa' ? 'فهرست مطالب' : 'Table of contents'}>
          <p className="reading-toc__title">{lang === 'fa' ? 'در این نوشته' : 'In this post'}</p>
          <ol>
            {headings.map((heading) => (
              <li key={heading.id} data-level={heading.level}>
                <a
                  href={`#${heading.id}`}
                  aria-current={activeId === heading.id ? 'location' : undefined}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
    </>
  )
}
