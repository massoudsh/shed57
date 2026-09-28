'use client'

import { useEffect } from 'react'

/** Sets document language/direction for the English route without restructuring the app tree. */
export function DocumentLocale({ lang, dir }: { lang: string; dir: 'rtl' | 'ltr' }) {
  useEffect(() => {
    const html = document.documentElement
    const prevLang = html.lang
    const prevDir = html.dir
    html.lang = lang
    html.dir = dir
    return () => {
      html.lang = prevLang
      html.dir = prevDir
    }
  }, [lang, dir])

  return null
}
