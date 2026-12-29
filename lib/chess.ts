// Client-safe dataset for «شطرنج با پسر برتر».
// The raw JSON is generated and validated move-by-move with python-chess
// (see .noqte/wiki/concepts/rama-section.md); this module only types and
// orders it into the teaching path.

import data from './chess-data.json'

export type ChessCategory = 'opening' | 'tactic' | 'mate' | 'sacrifice' | 'endgame'

export interface ChessFrame {
  /** Board position after the move (or the starting position for frame 0). */
  fen: string
  /** SAN of the move that produced this frame; absent on the first frame. */
  san?: string
  note: string
  /** python-chess square indices (0 = a1, 63 = h8) for the last move. */
  from?: number
  to?: number
}

export interface ChessQuiz {
  q: string
  options: string[]
  answer: number
  explain: string
}

export interface ChessLesson {
  id: string
  category: ChessCategory
  title: string
  english: string
  glyph: string
  intro: string
  idea: string
  tip: string
  quiz: ChessQuiz
  frames: ChessFrame[]
  mate: boolean
}

export interface ChessCategoryMeta {
  key: ChessCategory
  label: string
  glyph: string
  hint: string
}

export const CHESS_CATEGORIES: ChessCategoryMeta[] = [
  { key: 'opening', label: 'گشایش‌ها', glyph: '♙', hint: 'شروع‌های مشهور و نقشهٔ آن‌ها' },
  { key: 'tactic', label: 'تاکتیک‌ها', glyph: '♞', hint: 'چنگال، پین، سوراخ و شگفتی‌ها' },
  { key: 'mate', label: 'مات‌ها', glyph: '♜', hint: 'الگوهای مات و پایان‌های تماشایی' },
  { key: 'sacrifice', label: 'فداکاری‌ها', glyph: '♕', hint: 'جان‌فشانی برای یک ضربهٔ برنده' },
  { key: 'endgame', label: 'آخر بازی', glyph: '♖', hint: 'تکنیک‌های برد در بازی‌های پایانی' }
]

export const CHESS_CATEGORY_LABELS: Record<ChessCategory, string> = {
  opening: 'گشایش',
  tactic: 'تاکتیک',
  mate: 'مات',
  sacrifice: 'فداکاری',
  endgame: 'آخر بازی'
}

export const CHESS_LESSONS: ChessLesson[] = (() => {
  const raw = data as ChessLesson[]
  const order = new Map<ChessCategory, number>(
    CHESS_CATEGORIES.map((category, index) => [category.key, index])
  )
  return [...raw].sort((a, b) => {
    const byCategory = (order.get(a.category) ?? 99) - (order.get(b.category) ?? 99)
    return byCategory
  })
})()

export const CHESS_LESSON_COUNT = CHESS_LESSONS.length
