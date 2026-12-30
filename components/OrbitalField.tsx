'use client'

import { reducedMotionQuery } from '@/components/hooks/useReducedMotion'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { faDigits } from '@/lib/persian'

// A small, hand-built orrery for the home hero. Every planet is a real
// <button>: it orbits on an elliptical path, can be hovered to pause, and
// clicking cycles it through red → dark → lit. Some planets also blink or
// flush crimson on their own, so the scene never sits still.

type Mode = 'on' | 'red' | 'off'
type Trait = 'steady' | 'blink' | 'ember' | 'pulse'
type Tone = 'cyan' | 'lime' | 'rose' | 'amber' | 'violet' | 'ice' | 'emerald'

interface OrbitDef {
  /** horizontal semi-axis, in percent of the scene width */
  rx: number
  /** vertical semi-axis, in percent of the scene width */
  ry: number
  /** in-plane rotation of the ellipse, in degrees */
  tilt: number
  /** seconds per full revolution */
  period: number
  direction: 1 | -1
  color: string
}

interface PlanetDef {
  orbit: number
  /** diameter in cqw, relative to the orbital container */
  size: number
  tone: Tone
  /** starting angle on its orbit, in degrees */
  angle: number
  trait: Trait
  /** seconds between trait beats (blink / ember / pulse) */
  period?: number
  /** negative delay in seconds, so each planet starts mid-beat */
  delay?: number
  ringed?: boolean
}

const TAU = Math.PI * 2
const DEG = Math.PI / 180
const SCALE_MIN = 0.76
const SCALE_SPAN = 0.4

const ORBITS: OrbitDef[] = [
  { rx: 12.5, ry: 4.8, tilt: -10, period: 24, direction: 1, color: '#43f7ff' },
  { rx: 19.5, ry: 7.8, tilt: 8, period: 36, direction: -1, color: '#c6ff3d' },
  { rx: 26.5, ry: 11.4, tilt: -15, period: 48, direction: 1, color: '#ff5fd8' },
  { rx: 34, ry: 15.8, tilt: 6, period: 64, direction: -1, color: '#a479ff' },
  { rx: 41.5, ry: 20.2, tilt: -7, period: 86, direction: 1, color: '#ffb347' }
]

const PLANETS: PlanetDef[] = [
  { orbit: 0, size: 5, tone: 'amber', angle: 25, trait: 'ember', period: 6.4, delay: -1.2 },
  { orbit: 0, size: 3.8, tone: 'cyan', angle: 200, trait: 'blink', period: 4.6, delay: -0.8 },
  { orbit: 1, size: 5.4, tone: 'violet', angle: 95, trait: 'steady' },
  { orbit: 1, size: 4.2, tone: 'lime', angle: 225, trait: 'blink', period: 5.8, delay: -2.6 },
  { orbit: 1, size: 3.9, tone: 'rose', angle: 330, trait: 'pulse', period: 7.2, delay: -3.4 },
  { orbit: 2, size: 6.2, tone: 'cyan', angle: 35, trait: 'pulse', period: 6.8, delay: -1.8 },
  { orbit: 2, size: 4.6, tone: 'amber', angle: 160, trait: 'blink', period: 6.6, delay: -4.1 },
  { orbit: 2, size: 4, tone: 'emerald', angle: 285, trait: 'steady' },
  { orbit: 3, size: 6.8, tone: 'ice', angle: 15, trait: 'steady' },
  { orbit: 3, size: 4.8, tone: 'rose', angle: 125, trait: 'ember', period: 8.2, delay: -5.2 },
  { orbit: 3, size: 5.2, tone: 'violet', angle: 250, trait: 'blink', period: 7.4, delay: -1.1 },
  { orbit: 4, size: 7.6, tone: 'lime', angle: 60, trait: 'steady', ringed: true },
  { orbit: 4, size: 4.8, tone: 'emerald', angle: 150, trait: 'blink', period: 8.6, delay: -3.7 },
  { orbit: 4, size: 6.4, tone: 'amber', angle: 235, trait: 'ember', period: 9.6, delay: -6.4, ringed: true },
  { orbit: 4, size: 4.6, tone: 'ice', angle: 320, trait: 'pulse', period: 9, delay: -2.2 }
]

const MODE_LABEL: Record<Mode, string> = { on: 'روشن', red: 'سرخ', off: 'خاموش' }

const CYCLE: Mode[] = ['red', 'off', 'on']

function traitLabel(trait: Trait): string {
  switch (trait) {
    case 'blink':
      return 'چشمک‌زن'
    case 'ember':
      return 'گهگاه سرخ'
    case 'pulse':
      return 'نفس‌کش'
    default:
      return 'روشن'
  }
}

function project(orbit: OrbitDef, angle: number) {
  const tilt = orbit.tilt * DEG
  const ex = orbit.rx * Math.cos(angle)
  const ey = orbit.ry * Math.sin(angle)
  return {
    x: ex * Math.cos(tilt) - ey * Math.sin(tilt),
    y: ex * Math.sin(tilt) + ey * Math.cos(tilt),
    depth: (Math.sin(angle) + 1) / 2
  }
}

const LAYOUT = PLANETS.map((planet) => {
  const pos = project(ORBITS[planet.orbit], planet.angle * DEG)
  return {
    ...pos,
    scale: SCALE_MIN + pos.depth * SCALE_SPAN
  }
})

// Deterministic pseudo-random helpers: the server and the client must render
// identical stars, or React would complain about a hydration mismatch.
function pseudo(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

const STARS = Array.from({ length: 30 }, (_, i) => ({
  left: Number((4 + pseudo(i + 1) * 92).toFixed(2)),
  top: Number((4 + pseudo(i + 11.3) * 92).toFixed(2)),
  size: Number((1.2 + pseudo(i + 21.7) * 2.2).toFixed(2)),
  delay: Number((-pseudo(i + 31.1) * 7).toFixed(2)),
  duration: Number((3 + pseudo(i + 41.9) * 4).toFixed(2)),
  opacity: Number((0.32 + pseudo(i + 51.3) * 0.6).toFixed(2))
}))

const SPARK_COLORS = ['#c6ff3d', '#43f7ff', '#ff5fd8', '#a479ff', '#ffb347', '#ffffff']

interface Spark {
  id: number
  x: number
  y: number
  angle: number
  distance: number
  color: string
}

export function OrbitalField() {
  const [overrides, setOverrides] = useState<Record<number, Mode>>({})
  const [active, setActive] = useState<number | null>(null)
  const [sparks, setSparks] = useState<Spark[]>([])

  const rootRef = useRef<HTMLDivElement | null>(null)
  const sceneRef = useRef<HTMLDivElement | null>(null)
  const planetRefs = useRef<Array<HTMLButtonElement | null>>([])
  const anglesRef = useRef<number[]>(PLANETS.map((planet) => planet.angle * DEG))
  const hoverRef = useRef<number | null>(null)
  const focusRef = useRef<number | null>(null)
  const reduceRef = useRef(false)
  const wakeRef = useRef<() => void>(() => {})
  const sparkSeq = useRef(0)
  const timersRef = useRef<number[]>([])

  // Track the reduced-motion preference (and restart the loop if it changes).
  useEffect(() => {
    const query = window.matchMedia(reducedMotionQuery)
    reduceRef.current = query.matches
    const onChange = () => {
      reduceRef.current = query.matches
      if (!query.matches) wakeRef.current()
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // Clear pending spark timers on unmount.
  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.length = 0
    }
  }, [])

  // Orbit engine: one requestAnimationFrame loop positions every planet.
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    let width = scene.getBoundingClientRect().width
    let raf = 0
    let last = performance.now()

    const draw = () => {
      for (let i = 0; i < PLANETS.length; i++) {
        const el = planetRefs.current[i]
        if (!el) continue
        const planet = PLANETS[i]
        const pos = project(ORBITS[planet.orbit], anglesRef.current[i])
        const x = (pos.x / 100) * width
        const y = (pos.y / 100) * width
        const scale = SCALE_MIN + pos.depth * SCALE_SPAN
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`
        el.style.opacity = (0.64 + pos.depth * 0.36).toFixed(3)
        el.style.zIndex = String(12 + Math.round(pos.depth * 10))
      }
    }

    const frame = (now: number) => {
      raf = 0
      if (reduceRef.current) {
        draw()
        return
      }
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
      last = now
      for (let i = 0; i < PLANETS.length; i++) {
        const planet = PLANETS[i]
        const orbit = ORBITS[planet.orbit]
        const held = hoverRef.current === i || focusRef.current === i
        if (!held) {
          anglesRef.current[i] += (TAU / orbit.period) * orbit.direction * dt
        }
      }
      draw()
      raf = window.requestAnimationFrame(frame)
    }

    const start = () => {
      if (raf || reduceRef.current) return
      last = performance.now()
      raf = window.requestAnimationFrame(frame)
    }
    wakeRef.current = start

    draw()

    const observer = new ResizeObserver(() => {
      width = scene.getBoundingClientRect().width
      draw()
    })
    observer.observe(scene)

    start()

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      observer.disconnect()
      wakeRef.current = () => {}
    }
  }, [])

  const cyclePlanet = (index: number) => {
    setOverrides((prev) => {
      const current = prev[index]
      const next = current ? CYCLE[(CYCLE.indexOf(current) + 1) % CYCLE.length] : CYCLE[0]
      return { ...prev, [index]: next }
    })
  }

  const handleEnter = (index: number) => {
    hoverRef.current = index
    setActive(index)
  }

  const handleLeave = (index: number) => {
    if (hoverRef.current === index) hoverRef.current = null
    setActive(focusRef.current)
  }

  const handleFocus = (index: number) => {
    focusRef.current = index
    setActive(index)
  }

  const handleBlur = (index: number) => {
    if (focusRef.current === index) focusRef.current = null
    setActive(hoverRef.current)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const scene = sceneRef.current
    const root = rootRef.current
    if (!scene || !root) return
    const rect = scene.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    root.style.setProperty('--mx', nx.toFixed(3))
    root.style.setProperty('--my', ny.toFixed(3))
  }

  const resetTilt = () => {
    const root = rootRef.current
    if (!root) return
    root.style.setProperty('--mx', '0')
    root.style.setProperty('--my', '0')
  }

  const handleScenePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    if (reduceRef.current) return
    const scene = sceneRef.current
    if (!scene) return
    const rect = scene.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Number((((event.clientX - rect.left) / rect.width) * 100).toFixed(2))
    const y = Number((((event.clientY - rect.top) / rect.height) * 100).toFixed(2))
    const batch = sparkSeq.current++
    const count = 7
    const base = (batch * 47) % 360
    const created: Spark[] = Array.from({ length: count }, (_, k) => ({
      id: batch * 100 + k,
      x,
      y,
      angle: base + (360 / count) * k + (pseudo(batch * 3 + k + 1) - 0.5) * 26,
      distance: Number((11 + pseudo(batch * 7 + k + 2) * 10).toFixed(2)),
      color: SPARK_COLORS[k % SPARK_COLORS.length]
    }))
    setSparks((prev) => [...prev.slice(-28), ...created])
    const timer = window.setTimeout(() => {
      setSparks((prev) => prev.filter((spark) => !created.some((item) => item.id === spark.id)))
      timersRef.current = timersRef.current.filter((item) => item !== timer)
    }, 950)
    timersRef.current.push(timer)
  }

  const activeLabel =
    active !== null
      ? overrides[active]
        ? MODE_LABEL[overrides[active]]
        : traitLabel(PLANETS[active].trait)
      : null

  return (
    <div className="orbital" ref={rootRef}>
      <div
        className="orbital__scene"
        ref={sceneRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerDown={handleScenePointerDown}
      >
        <div className="orbital__tilt">
          <span className="orbital__nebula orbital__nebula--a" aria-hidden="true" />
          <span className="orbital__nebula orbital__nebula--b" aria-hidden="true" />
          <span className="orbital__nebula orbital__nebula--c" aria-hidden="true" />
          <span className="orbital__spot" aria-hidden="true" />

          {STARS.map((star, index) => (
            <span
              key={`star-${index}`}
              className="orbital__star"
              aria-hidden="true"
              style={
                {
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                  '--star-op': star.opacity
                } as CSSProperties
              }
            />
          ))}

          <svg className="orbital__rings" viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
            {ORBITS.map((orbit, index) => (
              <ellipse
                key={`orbit-${index}`}
                className="orbital__ring-line"
                cx="500"
                cy="500"
                rx={orbit.rx * 10}
                ry={orbit.ry * 10}
                transform={`rotate(${orbit.tilt} 500 500)`}
                fill="none"
                stroke={orbit.color}
                strokeWidth="1.6"
                strokeDasharray="3 16"
                strokeLinecap="round"
                style={{ animationDuration: `${44 + index * 22}s` }}
              />
            ))}
          </svg>

          <span className="orbital__core" aria-hidden="true" />
          <span className="orbital__comet" aria-hidden="true" />

          {PLANETS.map((planet, index) => {
            const override = overrides[index]
            const pos = LAYOUT[index]
            const initialTransform = `translate3d(${pos.x.toFixed(2)}cqw, ${pos.y.toFixed(2)}cqw, 0) scale(${pos.scale.toFixed(3)})`
            return (
              <button
                key={`planet-${index}`}
                ref={(node) => {
                  planetRefs.current[index] = node
                }}
                type="button"
                className="orbital__planet"
                data-tone={planet.tone}
                data-trait={planet.trait}
                data-mode={override ?? 'auto'}
                data-ringed={planet.ringed ? 'true' : undefined}
                aria-label={`سیارهٔ ${faDigits(index + 1)}، ${
                  override ? MODE_LABEL[override] : traitLabel(planet.trait)
                }. برای تغییر وضعیت کلیک کن`}
                style={
                  {
                    '--size': `${planet.size}cqw`,
                    '--delay': `${planet.delay ?? 0}s`,
                    '--period': `${planet.period ?? 6}s`,
                    transform: initialTransform,
                    zIndex: 12 + Math.round(pos.depth * 10)
                  } as CSSProperties
                }
                onClick={() => cyclePlanet(index)}
                onPointerEnter={() => handleEnter(index)}
                onPointerLeave={() => handleLeave(index)}
                onFocus={() => handleFocus(index)}
                onBlur={() => handleBlur(index)}
              >
                <span className="orbital__halo" aria-hidden="true" />
                {planet.ringed ? <span className="orbital__ring" aria-hidden="true" /> : null}
                <span className="orbital__ball" aria-hidden="true">
                  <span className="orbital__ember" />
                  <span className="orbital__glint" />
                </span>
              </button>
            )
          })}

          {sparks.map((spark) => (
            <span
              key={`spark-${spark.id}`}
              className="orbital__spark"
              aria-hidden="true"
              style={
                {
                  left: `${spark.x}%`,
                  top: `${spark.y}%`,
                  background: spark.color,
                  boxShadow: `0 0 8px ${spark.color}`,
                  '--a': `${spark.angle}deg`,
                  '--dist': spark.distance
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>

      <p className="orbital__status" data-active={active !== null ? 'true' : undefined} aria-live="polite">
        {active !== null && activeLabel
          ? `سیارهٔ ${faDigits(active + 1)} · ${activeLabel}`
          : 'به سیاره‌ها دست بزن؛ با هر کلیک سرخ، خاموش و دوباره روشن می‌شوند.'}
      </p>
    </div>
  )
}
