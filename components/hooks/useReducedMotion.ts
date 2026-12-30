import { useSyncExternalStore } from 'react'

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function mediaQuery() {
  return typeof window !== 'undefined' ? window.matchMedia?.(reducedMotionQuery) : undefined
}

export function prefersReducedMotion(): boolean {
  return mediaQuery()?.matches ?? false
}

export function scrollMotion(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth'
}

function subscribe(onChange: () => void) {
  const query = mediaQuery()
  query?.addEventListener('change', onChange)
  return () => query?.removeEventListener('change', onChange)
}

const staticOnServer = () => true

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, staticOnServer)
}
