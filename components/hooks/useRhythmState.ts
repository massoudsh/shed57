import { useEffect, useState } from 'react'
import { emptyRhythmState, loadRhythmState, saveRhythmState } from '@/lib/rhythm-storage'

export function useRhythmState() {
  const [state, setState] = useState(emptyRhythmState)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try { setState(loadRhythmState(window.localStorage)) } catch { /* Storage is disabled. */ }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try { saveRhythmState(window.localStorage, state) } catch { /* Storage is disabled. */ }
  }, [state, loaded])

  return { state, setState, loaded }
}
