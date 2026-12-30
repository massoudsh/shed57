import assert from 'node:assert/strict'
import test from 'node:test'
import { encodePayload, emptyState, getThreadThoughts } from '@/lib/fekrgah'
import { importSharedLocation } from '@/lib/fekrgah-share'
import { normalizePersian } from '@/lib/persian'
import { emptyRhythmState, loadRhythmState, saveRhythmState } from '@/lib/rhythm-storage'
import { searchContent } from '@/lib/search'

test('Persian search folds Arabic letters, diacritics and half-spaces', () => {
  assert.equal(normalizePersian('  كَار\u200cكردن با دَست  '), 'کار کردن با دست')
  const query = searchContent('كَار\u200cكردن دَست', { kind: 'experience' })
  assert.ok(query.results.some(({ href }) => href === '/experiences/dast-ha'))
  assert.deepEqual(searchContent('\u200c  ').results, [])
})

test('shared thought imports Persian text as a guest and removes the fragment', () => {
  const text = 'فکری برای گفتگو 🌱'
  const token = encodePayload([text, 'پاسخ من'])
  let id = 0
  const result = importSharedLocation(emptyState,
    { pathname: '/fekrgah', search: '?from=friend', hash: `#f=${token}` },
    { now: 42, makeId: () => `id-${++id}` })
  assert.equal(result.arrived?.text, text)
  assert.equal(result.cleanHref, '/fekrgah?from=friend')
  assert.ok(result.arrived)
  const turns = getThreadThoughts(result.state.thoughts, result.arrived.threadId)
  assert.equal(turns[0].guest, true)
  assert.ok(turns.some((turn) => turn.text === 'پاسخ من'))
})

test('legacy links preserve other parameters and invalid links do not change state', () => {
  const opts = { now: 42, makeId: () => 'id' }
  const parse = (search: string) => importSharedLocation(emptyState,
    { pathname: '/fekrgah', search, hash: '#board' }, opts)
  assert.equal(parse(`?f=${encodePayload(['یک فکر'])}`).arrived?.text, 'یک فکر')
  for (const token of ['', '!!!', 'A'.repeat(4097)]) {
    const result = parse(`?lang=fa&f=${token}`)
    assert.equal(result.state, emptyState)
    assert.equal(result.cleanHref, '/fekrgah?lang=fa#board')
  }
})

test('rhythm persists checks and notes and recovers from malformed storage', () => {
  const values = new Map<string, string>()
  const storage = { getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value) }
  const day = '2026-12-30'
  const id = emptyRhythmState.blocks[0].id
  saveRhythmState(storage, { ...emptyRhythmState,
    checks: { [day]: [id, id], bad: [id] }, notes: { [day]: 'یادداشت' } })
  const loaded = loadRhythmState(storage)
  assert.deepEqual(loaded.checks, { [day]: [id] })
  assert.deepEqual(loaded.notes, { [day]: 'یادداشت' })
  assert.deepEqual(loaded.blocks, emptyRhythmState.blocks)
  assert.equal(loadRhythmState({ getItem: () => '{' }), emptyRhythmState)
  assert.doesNotThrow(() => saveRhythmState({ setItem() { throw new Error('full') } }, loaded))
})
