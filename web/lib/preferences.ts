export type ReaderSize = 's' | 'm' | 'l'
export type ReaderLeading = 'tight' | 'normal' | 'loose'
export type MotionPref = 'full' | 'calm'

export interface ReaderPreferences {
  size: ReaderSize
  leading: ReaderLeading
  motion: MotionPref
}

export const PREFS_KEY = 'reader-prefs'
export const PREFS_EVENT = 'reader-prefs-change'

export const DEFAULT_PREFERENCES: ReaderPreferences = {
  size: 'm',
  leading: 'normal',
  motion: 'full'
}

const SIZES: ReaderSize[] = ['s', 'm', 'l']
const LEADINGS: ReaderLeading[] = ['tight', 'normal', 'loose']
const MOTIONS: MotionPref[] = ['full', 'calm']

function pick<T extends string>(value: unknown, allowed: T[], fallback: T): T {
  return typeof value === 'string' && (allowed as string[]).includes(value) ? (value as T) : fallback
}

export function normalizePreferences(input: unknown): ReaderPreferences {
  const raw = (input ?? {}) as Partial<Record<keyof ReaderPreferences, unknown>>
  return {
    size: pick(raw.size, SIZES, DEFAULT_PREFERENCES.size),
    leading: pick(raw.leading, LEADINGS, DEFAULT_PREFERENCES.leading),
    motion: pick(raw.motion, MOTIONS, DEFAULT_PREFERENCES.motion)
  }
}

export function readPreferences(): ReaderPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES
  try {
    return normalizePreferences(JSON.parse(window.localStorage.getItem(PREFS_KEY) ?? '{}'))
  } catch {
    return DEFAULT_PREFERENCES
  }
}

/** Writes preferences to <html> data attributes; CSS owns the actual values. */
export function applyPreferences(prefs: ReaderPreferences): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.readerSize = prefs.size
  root.dataset.readerLeading = prefs.leading
  root.dataset.motion = prefs.motion
}

export function savePreferences(prefs: ReaderPreferences): void {
  applyPreferences(prefs)
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
  } catch {
    /* Preferences still apply for this visit when storage is blocked. */
  }
  window.dispatchEvent(new CustomEvent<ReaderPreferences>(PREFS_EVENT, { detail: prefs }))
}

/** Inline pre-paint script: avoids a flash of default typography or theme. */
export const BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var p=JSON.parse(localStorage.getItem('${PREFS_KEY}')||'{}');d.dataset.readerSize=p.size==='s'||p.size==='l'?p.size:'m';d.dataset.readerLeading=p.leading==='tight'||p.leading==='loose'?p.leading:'normal';d.dataset.motion=p.motion==='calm'?'calm':'full';var t=localStorage.getItem('theme');var dark=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(dark){d.classList.add('dark');}}catch(e){}})();`
