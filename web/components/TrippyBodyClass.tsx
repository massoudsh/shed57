'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface TrippyBodyClassProps {
  showBg: boolean
  isRTL: boolean
}

export function TrippyBodyClass({ showBg, isRTL }: TrippyBodyClassProps) {
  useEffect(() => {
    const body = document.body
    const classes = cn(
      'trippy-body flex min-h-screen w-full flex-col items-center text-foreground antialiased',
      showBg ? 'bg-background' : 'subpage-bg',
      isRTL && 'persian-main'
    )
    body.className = classes
    body.dataset.trippy = 'shed57'
    body.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = isRTL ? 'fa-IR' : 'en'
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'

    return () => {
      body.className = 'min-h-screen antialiased'
      delete body.dataset.trippy
    }
  }, [showBg, isRTL])

  return null
}
