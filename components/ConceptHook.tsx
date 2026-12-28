import type { ReactNode } from 'react'

/**
 * The quoted one-line hook that opens a concept page, standing in for the
 * badge, date and tag chips that used to sit under the title.
 */
export function ConceptHook({ children }: { children: ReactNode }) {
  return (
    <span className="concept-hook">
      <span className="concept-hook__mark" aria-hidden="true">
        «
      </span>
      <span className="concept-hook__text">{children}</span>
      <span className="concept-hook__mark" aria-hidden="true">
        »
      </span>
    </span>
  )
}
