'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { faDigits } from '@/lib/persian'
import {
  CHAMBER_BANDS,
  CHAMBER_HZ,
  CHAMBER_LAWS,
  CHAMBER_WARNING
} from '@/lib/chamber'

/** One screen of wave shows this many full cycles, whatever the frequency. */
const CYCLES = 6
const SAMPLES = 360

function buildWave(hz: number): string {
  const mid = 50
  const amp = 38
  const points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const t = i / SAMPLES
    const x = t * 1000
    const a = Math.sin(t * CYCLES * Math.PI * 2)
    const b = Math.sin(t * CYCLES * Math.PI * 4 + 0.7) * 0.14
    const y = mid - amp * (a + b)
    return `${x.toFixed(2)},${y.toFixed(2)}`
  })
  return `M ${points.join(' L ')}`
}

function bandFor(hz: number) {
  return (
    CHAMBER_BANDS.find((band) => hz >= band.min && hz < band.max) ??
    CHAMBER_BANDS[CHAMBER_BANDS.length - 1]
  )
}

export function ChamberField() {
  const [hz, setHz] = useState<number>(CHAMBER_HZ)
  const [soundOn, setSoundOn] = useState(false)
  const [soundBlocked, setSoundBlocked] = useState(false)
  const audioRef = useRef<{ ctx: AudioContext; osc: OscillatorNode; gain: GainNode } | null>(null)

  const wave = useMemo(() => buildWave(hz), [hz])
  const band = bandFor(hz)
  const isTheta = band.key === 'theta'
  const isTarget = hz === CHAMBER_HZ
  const snap = (value: number) => Math.max(0.5, Math.min(100, Math.round(value * 2) / 2))

  const stopTone = () => {
    const audio = audioRef.current
    if (!audio) return
    audioRef.current = null
    setSoundOn(false)
    try {
      audio.gain.gain.cancelScheduledValues(audio.ctx.currentTime)
      audio.gain.gain.setTargetAtTime(0.0001, audio.ctx.currentTime, 0.03)
      audio.osc.stop(audio.ctx.currentTime + 0.25)
    } catch {
      // Already stopped.
    }
    window.setTimeout(() => {
      void audio.ctx.close().catch(() => {})
    }, 300)
  }

  const startTone = async () => {
    setSoundBlocked(false)
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) {
        setSoundBlocked(true)
        return
      }
      const ctx = new Ctor()
      await ctx.resume().catch(() => {})
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = hz
      gain.gain.value = 0.0001
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.5)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      audioRef.current = { ctx, osc, gain }
      setSoundOn(true)
    } catch {
      setSoundBlocked(true)
    }
  }

  const toggleTone = () => {
    if (soundOn) stopTone()
    else void startTone()
  }

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.osc.frequency.setTargetAtTime(hz, audio.ctx.currentTime, 0.04)
    }
  }, [hz])

  useEffect(() => {
    return () => {
      const audio = audioRef.current
      if (!audio) return
      try {
        audio.osc.stop()
      } catch {
        // Already stopped.
      }
      void audio.ctx.close().catch(() => {})
    }
  }, [])

  return (
    <section id="chamber" className="chamber" aria-labelledby="chamber-title">
      <header className="chamber__head">
        <span className="eyebrow">میدانِ اتاق</span>
        <h2 id="chamber-title" className="chamber__title">
          چهل‌هرتزِ ایستاده
        </h2>
        <p className="chamber__lede">
          پشتِ درِ قرمز، هوا خالی نیست؛ با یک ریتم پر شده که از دیوارها برنمی‌گردد، در
          خودِ فضا ایستاده است. دستگیرهٔ زیر را بکش تا بسامد میدان را از باندهای کند تا
          تیز حرکت بدهی و ببینی اتاق از کجا شروع می‌کند.
        </p>
      </header>

      <div className="chamber__panel glass">
        <div className="chamber__readout">
          <div className="chamber__freq">
            <span className="chamber__freq-number">{faDigits(hz.toFixed(1))}</span>
            <span className="chamber__freq-unit">هرتز</span>
          </div>
          <div className="chamber__band" data-theta={isTheta ? 'true' : 'false'}>
            <strong>{band.label}</strong>
            <span>باند {band.range} هرتز</span>
          </div>
        </div>

        <svg
          className="chamber__wave"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          role="img"
          aria-label={`موج سینوسی ${hz.toFixed(1)} هرتز؛ هر ثانیه ${hz.toFixed(1)} سیکل`}
        >
          <defs>
            <linearGradient id="chamber-wave-gradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c2d08c" />
              <stop offset="0.55" stopColor="#9eb060" />
              <stop offset="1" stopColor="#e6c46a" />
            </linearGradient>
          </defs>
          <line x1="0" y1="50" x2="1000" y2="50" className="chamber__axis" />
          <path
            d={wave}
            fill="none"
            stroke="url(#chamber-wave-gradient)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="chamber__controls">
          <label className="chamber__label" htmlFor="chamber-hz">
            بسامد میدان
            <span>{faDigits(hz.toFixed(1))} هرتز</span>
          </label>
          <input
            id="chamber-hz"
            className="chamber__slider"
            type="range"
            min="0.5"
            max="100"
            step="0.5"
            value={hz}
            aria-valuemin={0.5}
            aria-valuemax={100}
            aria-valuenow={hz}
            aria-valuetext={`${hz.toFixed(1)} هرتز، باند ${band.label}`}
            onChange={(event) => setHz(snap(Number(event.target.value)))}
          />
          <div className="chamber__ticks" aria-hidden="true">
            {CHAMBER_BANDS.map((item) => (
              <span
                key={item.key}
                data-active={band.key === item.key ? 'true' : 'false'}
                style={{ flexGrow: item.max - item.min }}
              >
                {item.label}
              </span>
            ))}
          </div>
          <div className="chamber__actions">
            <button
              type="button"
              className="chamber__button"
              aria-pressed={soundOn}
              onClick={toggleTone}
            >
              {soundOn ? 'خاموش کردن صدا' : 'شنیدنِ یک لحظه'}
            </button>
            <button
              type="button"
              className="chamber__button chamber__button--ghost"
              onClick={() => setHz(CHAMBER_HZ)}
              disabled={isTarget}
            >
              بازگشت به ۴۰ هرتز
            </button>
            <span className="chamber__hint" role="status" aria-live="polite">
              {soundBlocked
                ? 'مرورگر صدا را نگذاشت؛ با اجازه‌دادن به پخش صدا دوباره امتحان کن.'
                : soundOn
                  ? `در حال پخش ${faDigits(hz.toFixed(1))} هرتز — صدای کم، فقط برای یک لحظه.`
                  : `در هر ثانیه ${faDigits(hz.toFixed(1))} سیکل؛ هر سیکل ${faDigits((1000 / hz).toFixed(1))} هزارم ثانیه.`}
            </span>
          </div>
        </div>
      </div>

      <ol className="chamber__laws">
        {CHAMBER_LAWS.map((law) => (
          <li key={law.n} className="chamber-law glass">
            <span className="chamber-law__n">{law.n}</span>
            <h3 className="chamber-law__title">{law.title}</h3>
            <p className="chamber-law__text">{law.text}</p>
          </li>
        ))}
      </ol>

      <p className="chamber__warning">{CHAMBER_WARNING}</p>
    </section>
  )
}
