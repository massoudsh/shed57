'use client'

import { useEffect } from 'react'

const STORAGE_KEY = 'shed57-theme'

function getPreferredTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider() {
  useEffect(() => {
    const theme = getPreferredTheme()
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [])

  return null
}

export function ThemeToggle({ isRTL }: { isRTL: boolean }) {
  const label = isRTL ? 'تغییر تم' : 'Toggle theme'

  return (
    <button
      type="button"
      className="vf-btn vf-btn--ghost vf-btn--sm"
      aria-label={label}
      onClick={() => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
        document.documentElement.classList.toggle('dark', next === 'dark')
        window.localStorage.setItem(STORAGE_KEY, next)
      }}
    >
      {isRTL ? 'تم' : 'Theme'}
    </button>
  )
}
