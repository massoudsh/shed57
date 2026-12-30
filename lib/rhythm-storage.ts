import { dayStart, dayEnd, minBlockMinutes, rhythmBlocks as defaultBlocks, rhythmKinds, type RhythmBlock, type RhythmKind } from '@/lib/rhythm'

const STORAGE_KEY = 'shed57.rhythm.v1'

export interface RhythmState {
  blocks: RhythmBlock[]
  checks: Record<string, string[]>
  notes: Record<string, string>
}

export const emptyRhythmState: RhythmState = { blocks: defaultBlocks, checks: {}, notes: {} }

function normalizeBlocks(value: unknown): RhythmBlock[] | null {
  if (!Array.isArray(value) || value.length === 0) return null

  const blocks: RhythmBlock[] = []
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') return null
    const entry = raw as Record<string, unknown>
    const id = typeof entry.id === 'string' && entry.id ? entry.id : null
    const title = typeof entry.title === 'string' ? entry.title.trim() : ''
    const start = typeof entry.start === 'number' ? Math.round(entry.start) : NaN
    const end = typeof entry.end === 'number' ? Math.round(entry.end) : NaN
    const kind = rhythmKinds.includes(entry.kind as RhythmKind)
      ? (entry.kind as RhythmKind)
      : null
    if (!id || !title || !Number.isFinite(start) || !Number.isFinite(end) || !kind) {
      return null
    }
    if (start < dayStart || end > dayEnd || end - start < minBlockMinutes) {
      return null
    }
    blocks.push({
      id,
      title,
      start,
      end,
      kind,
      detail:
        typeof entry.detail === 'string' && entry.detail.trim()
          ? entry.detail.trim()
          : undefined
    })
  }

  const sorted = blocks.sort((a, b) => a.start - b.start)
  for (let index = 1; index < sorted.length; index += 1) {
    if (sorted[index].start < sorted[index - 1].end) return null
  }
  return sorted
}

function sanitizeChecks(value: unknown): Record<string, string[]> {
  if (!value || typeof value !== 'object') return {}
  const result: Record<string, string[]> = {}
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !Array.isArray(entry)) continue
    const ids = entry.filter((item): item is string => typeof item === 'string')
    if (ids.length) result[key] = Array.from(new Set(ids))
  }
  return result
}

function sanitizeNotes(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object') return {}
  const result: Record<string, string> = {}
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(key) && typeof entry === 'string' && entry.trim()) {
      result[key] = entry.slice(0, 600)
    }
  }
  return result
}

export function loadRhythmState(storage: Pick<Storage, 'getItem'>): RhythmState {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return emptyRhythmState
    const parsed = JSON.parse(raw) as Partial<RhythmState>
    return {
      blocks: normalizeBlocks(parsed.blocks) ?? defaultBlocks,
      checks: sanitizeChecks(parsed.checks),
      notes: sanitizeNotes(parsed.notes)
    }
  } catch {
    return emptyRhythmState
  }
}

export function saveRhythmState(storage: Pick<Storage, 'setItem'>, state: RhythmState): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // The board still works for this visit when persistence is unavailable.
  }
}
