import type { ReactNode } from 'react'
import { faDigits } from '@/lib/persian'

type Tone = 'good' | 'warn' | 'bad' | 'neutral'

export function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  hint,
  onChange
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  hint?: string
  onChange: (value: number) => void
}) {
  return (
    <div className="gt-slider">
      <div className="gt-slider__head">
        <label htmlFor={id} className="gt-slider__label">
          {label}
        </label>
        <output htmlFor={id} className="gt-slider__value">
          {display}
        </output>
      </div>
      <input
        id={id}
        className="gt-slider__input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      {hint ? <p className="gt-slider__hint">{hint}</p> : null}
    </div>
  )
}

export function Stat({
  label,
  value,
  note,
  tone
}: {
  label: string
  value: string
  note?: string
  tone?: Tone
}) {
  return (
    <div className="gt-stat" data-tone={tone}>
      <span className="gt-stat__label">{label}</span>
      <strong className="gt-stat__value">{value}</strong>
      {note ? <span className="gt-stat__note">{note}</span> : null}
    </div>
  )
}

export function ThresholdMeter({
  value,
  max,
  threshold,
  valueLabel,
  thresholdLabel,
  tone
}: {
  value: number
  max: number
  threshold: number
  valueLabel: string
  thresholdLabel: string
  tone?: Tone
}) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  const mark = max > 0 ? Math.max(0, Math.min(1, threshold / max)) : 0
  return (
    <div className="gt-meter" data-tone={tone}>
      <div className="gt-meter__head">
        <span>{valueLabel}</span>
        <span>{thresholdLabel}</span>
      </div>
      <div
        className="gt-meter__track"
        dir="ltr"
        role="img"
        aria-label={`${valueLabel}؛ ${thresholdLabel}`}
      >
        <span className="gt-meter__fill" style={{ width: `${ratio * 100}%` }} />
        <span className="gt-meter__mark" style={{ left: `${mark * 100}%` }} />
      </div>
    </div>
  )
}

export function BarRow({
  label,
  value,
  max,
  display,
  tone
}: {
  label: string
  value: number
  max: number
  display: string
  tone?: Tone
}) {
  const width = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  return (
    <div className="gt-bar" data-tone={tone}>
      <div className="gt-bar__head">
        <span className="gt-bar__label">{label}</span>
        <span className="gt-bar__value">{display}</span>
      </div>
      <div className="gt-bar__track" dir="ltr" aria-hidden="true">
        <span className="gt-bar__fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}

export function Verdict({
  tone = 'neutral',
  title,
  children
}: {
  tone?: Tone
  title: string
  children: ReactNode
}) {
  return (
    <div className="gt-verdict" data-tone={tone}>
      <strong className="gt-verdict__title">{title}</strong>
      <div className="gt-verdict__body">{children}</div>
    </div>
  )
}

