import { useEffect, useRef, useState } from 'react'
import { emptyState, loadState, saveState, type FekrgahState } from '@/lib/fekrgah'
import { importSharedLocation } from '@/lib/fekrgah-share'

export function useFekrgahState(makeId: () => string) {
  const [state, setState] = useState<FekrgahState>(emptyState)
  const [hydrated, setHydrated] = useState(false)
  const [arrived, setArrived] = useState<{ text: string; threadId: string } | null>(null)
  const bootedRef = useRef(false)

  // Wake the brain: read the local store and, if the visitor arrived through a
  // shared link, let the arrived thought settle in as a guest thread.
  useEffect(() => {
    // Strict Mode runs mount effects twice in development; boot must happen
    // once or the second pass (with `?f=` already stripped) would overwrite the
    // arrived thought with the pre-import store.
    if (bootedRef.current) return
    bootedRef.current = true
    let loaded = loadState()
    try {
      const imported = importSharedLocation(loaded, window.location, { now: Date.now(), makeId })
      loaded = imported.state
      if (imported.arrived) setArrived(imported.arrived)
      if (imported.cleanHref) window.history.replaceState(window.history.state, '', imported.cleanHref)
    } catch {
      // A malformed token must never block the board from opening.
    }
    setState(loaded)
    setHydrated(true)
  }, [makeId])

  useEffect(() => {
    if (hydrated) saveState(state)
  }, [state, hydrated])

  return { state, setState, hydrated, arrived, setArrived }
}
