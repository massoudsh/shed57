'use client'

import { useEffect, useState } from 'react'
import { BulbIcon } from '@/components/BulbIcon'

const STORAGE_KEY = 'theme'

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
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#171b1b' : '#faf9f6')
  }, [])

  return null
}

export function ThemeToggle({ isRTL }: { isRTL: boolean }) {
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const sync = () => setPressed(document.documentElement.classList.contains('dark'))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return (
    <button
      type="button"
      id="site-theme-toggle"
      className="vf-btn vf-btn--ghost vf-btn--sm"
      aria-pressed={pressed}
      onClick={() => {
        const dark = document.documentElement.classList.toggle('dark')
        document
          .querySelector('meta[name="theme-color"]')
          ?.setAttribute('content', dark ? '#171b1b' : '#faf9f6')
        try {
          localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
        } catch {
          /* Theme remains usable when storage is blocked. */
        }
        setPressed(dark)
      }}
    >
      <BulbIcon name={pressed ? 'bulb' : 'bulb-off'} size={15} />
      {isRTL ? 'حالت تیره' : 'Dark mode'}
    </button>
  )
}
