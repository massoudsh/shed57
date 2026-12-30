'use client'

import { useReducedMotion } from '@/components/hooks/useReducedMotion'
import { useEffect, useRef } from 'react'

/**
 * A soft aurora spotlight that trails the pointer across the whole landing.
 * Purely decorative: it sits behind the page content, never blocks pointer
 * events, and stays still when the visitor prefers reduced motion.
 */
export function HomeGlow() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (reduced) {
      ref.current?.style.removeProperty('opacity')
      return
    }
    const glow = ref.current
    const host = glow?.parentElement
    if (!glow || !host) return

    let raf = 0
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = host.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        if (x < -180 || y < -180 || x > rect.width + 180 || y > rect.height + 180) {
          glow.style.opacity = '0'
          return
        }
        glow.style.setProperty('--gx', `${x.toFixed(1)}px`)
        glow.style.setProperty('--gy', `${y.toFixed(1)}px`)
        glow.style.opacity = '1'
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return <span ref={ref} className="home-glow" aria-hidden="true" />
}
