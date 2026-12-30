import type { ReactNode } from 'react'
import type { CharterGameMeta } from '@/lib/charter-games'

export function Rule({ children }: { children: ReactNode }) {
  return (
    <p className="gt-rule">
      <span className="gt-rule__label">قاعده‌ای که بازی را عوض می‌کند</span>
      <span className="gt-rule__body">{children}</span>
    </p>
  )
}

function PrincipleLink({ principle }: { principle: CharterGameMeta['principle'] }) {
  return (
    <a className="gt-principle" href={principle.href}>
      <span className="gt-principle__kicker">اصل مرام‌نامه</span>
      <span className="gt-principle__text">
        اصل {principle.num} · {principle.title}
      </span>
    </a>
  )
}

export function ScenarioHead({
  meta,
  players,
  children
}: {
  meta: CharterGameMeta
  players: string
  children: ReactNode
}) {
  return (
    <header className="gt-scene__head">
      <figure className="gt-scene__media">
        <img src={meta.image.src} alt={meta.image.alt} loading="lazy" decoding="async" />
      </figure>
      <div className="gt-scene__intro">
        <span className="gt-scene__kicker">{meta.kicker}</span>
        <h3 className="gt-scene__title">{meta.title}</h3>
        <div className="gt-scene__story">{children}</div>
        <p className="gt-scene__players">
          <span className="gt-scene__players-label">بازیکنان:</span> {players}
        </p>
        {meta.cast && meta.cast.length > 0 ? (
          <ul className="gt-cast" aria-label="چهره‌های این بازی">
            {meta.cast.map((person) => (
              <li key={person.name} className="gt-cast__item">
                <img
                  className="gt-cast__avatar"
                  src={person.avatar}
                  alt={person.alt}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gt-cast__text">
                  <strong className="gt-cast__name">{person.name}</strong>
                  {person.role ? <span className="gt-cast__role">{person.role}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="gt-scene__foot">
          <span className="gt-scene__family">خانوادهٔ بازی: {meta.family}</span>
          <PrincipleLink principle={meta.principle} />
        </div>
      </div>
    </header>
  )
}

