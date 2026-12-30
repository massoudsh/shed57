// فکرگاه — the thought engine: a deterministic, client-safe "second mind".
// It analyses a thought with lightweight Persian text features, reflects on it
// from a rotating set of angles, explains the whole loop back to its author and
// lays the thoughts out as a neuron graph. No Node-only imports: the page, the
// client board and any script can share it.

import { faDigits, normalizePersian } from '@/lib/persian'
import { site } from '@/lib/site'

export const STORAGE_KEY = 'shed57.fekrgah.v1'
export const MAX_THOUGHT_LENGTH = 600
export const MAX_THOUGHTS = 240
export const SHARE_TEXT_BUDGET = 1400

export type TurnRole = 'seed' | 'you' | 'other'

export interface Thought {
  id: string
  threadId: string
  parentId: string | null
  role: TurnRole
  text: string
  createdAt: number
  depth: number
  /** Move key of a reflection, so the loop can avoid the same angle twice. */
  move?: string
  /** One-line essence of a reflection, used in the explanation journey. */
  gist?: string
  /** True when the root came from someone else's shared link. */
  guest?: boolean
}

export interface FekrgahState {
  thoughts: Thought[]
  activeThreadId: string | null
  activeThoughtId: string | null
}

export const emptyState: FekrgahState = {
  thoughts: [],
  activeThreadId: null,
  activeThoughtId: null
}

/* ── Text analysis ───────────────────────────────────────────── */

const STOPWORDS = new Set(
  `و در به از که این آن را با برای تا هم یا اگر اما ولی چون پس دیگر فقط حتی باز دیگه
   همه هیچ هر خیلی زیاد کم بیشتر کمتر الان حالا امروز دیروز فردا اینجا آنجا کجا وقتی
   خودم خودت خودش خودمان خودتان خودشان خود من تو او ما شما آنها ایشان یک یه
   نیست هست بود شد شده بودم بودی بودیم شدم شدی شدیم
   شود میشود نمیشود میکنم میکنی میکند نمیکند کنند کنم کنی کنیم کنه کنم باشه
   دارد دارم داری دارند داشت داشتم
   میخواهم میخوام میگم گفتم بگو بگم بگی بده بیا برو بیاد بیام میام میاد میره بره
   نمی نمیشه میشه تونم بتونم باید نباید شاید حتما حتماً واقعا واقعاً اصلا اصلاً
   چی چه چرا چطور چگونه آیا کدام چقدر چند طور مثل اینکه چون البته کاش ای خب خوب
   بله نه آره نخیر چیزی چیز کسی کس هیچکس هیچکس هیچچیز
   اینطور آنطور همین همان اینهمه آنقدر اینقدر تازه هنوز دوباره دیگه دیگر بار دفعه
   یه کم کمی خواستم بخوام حرف حرفی
   است هست نیستم نیستی نیستیم شد شدند شدم شدی شدیم شده بشم بشی بشه بشیم بشید بشن
   باشد باشم باشی باشیم باشید باشند بودن بود کردن گرفتن
   کند کنم کنی کنیم کنید کنند کنه کنن بکن بکنم بکنی بکنه بکنیم بکنید بکنند
   داد دادم دادی دادیم دادن دهد دهم دهی دهیم دهید دهند بده بدم بدهی بدهیم بدهید بدهند
   گرفت گرفتم گرفتی گرفتیم گرفتند بگیرم بگیری بگیره بگیریم بگیرید بگیرند
   رفت رفتم رفتی رفتیم رفتند برم بری بره بریم برید برن
   میاد میام میای میان میایم بیاد بیام بیای بیایم بیاید
   درباره راجع یعنی انگار اینکه طوری جوری
   همیشه هرگز باید نباید حتما حتماً غیرممکن هیچ‌وقت هیچوقت هیچ وقت
   نمی‌دانم نمی‌دونم نمی دانم نمیدونم دانم`
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => normalizePersian(word))
)

interface TokenRecord {
  key: string
  surface: string
}

function tokenize(text: string): TokenRecord[] {
  const out: TokenRecord[] = []
  // ZWNJ counts as part of a word, so «نمی‌دانم» stays one token instead of
  // leaking its second half («دانم») as a keyword.
  for (const raw of text.split(/[^\p{L}\p{N}\u200c]+/u)) {
    const surface = raw.trim()
    if (!surface) continue
    const key = normalizePersian(surface)
    if (key.replace(/[^\p{L}]/gu, '').length < 3) continue
    if (/^\d+$/.test(key)) continue
    // Present-tense verbs («می‌گویی»، «نمی‌توانم») carry grammar, not theme.
    if (/^ن?می\u200c/.test(surface)) continue
    if (STOPWORDS.has(key)) continue
    out.push({ key, surface })
  }
  return out
}

/** Top keywords of a text, in their original spelling, most frequent first. */
export function keywords(text: string, limit = 5): string[] {
  const seen = new Map<string, { count: number; surface: string }>()
  for (const token of tokenize(text)) {
    const entry = seen.get(token.key)
    if (entry) entry.count += 1
    else seen.set(token.key, { count: 1, surface: token.surface })
  }
  return Array.from(seen.values())
    .sort((a, b) => b.count - a.count || b.surface.length - a.surface.length)
    .slice(0, limit)
    .map((entry) => entry.surface)
}

/** Collapses whitespace and clips a text to `max` characters. */
export function clip(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, Math.max(1, max - 1)).replace(/[\s،؛,.:-]+$/u, '')}…`
}

function sentences(text: string): string[] {
  // Split by hand instead of a lookbehind regex so older Safari parses it too.
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const parts: string[] = []
  let current = ''
  for (const char of clean) {
    current += char
    if (char === '.' || char === '!' || char === '?' || char === '؟' || char === '…' || char === '؛') {
      if (current.trim()) parts.push(current.trim())
      current = ''
    }
  }
  if (current.trim()) parts.push(current.trim())
  return parts
}

/** The sentence that carries the most weight (a question first, then length). */
export function keySentence(text: string): string {
  const parts = sentences(text)
  if (!parts.length) return clip(text, 120)
  const question = parts.find((part) => /[?؟]/.test(part))
  if (question) return trimEndPunct(clip(question, 140))
  return trimEndPunct(clip([...parts].sort((a, b) => b.length - a.length)[0] ?? parts[0], 140))
}

/** Drops a trailing full stop when a sentence is quoted inside another one. */
function trimEndPunct(text: string): string {
  return text.replace(/[\s.؛,]+$/u, '').trim()
}

// Lookahead rather than `\b`: JS word boundaries do not understand Persian
// letters, so «چرا …» without a question mark would never be detected.
const QUESTION_START = /^(چرا|چطور|چگونه|آیا|چه|چی|کی|کِی|کجا|کدام|چقدر|چند|مگر)(?=\s|$)/

/** Pulls a question out of the text, if there is one, and clips it. */
export function extractQuestion(text: string): string | null {
  for (const part of sentences(text)) {
    if (/[?؟]/.test(part)) return trimEndPunct(clip(part, 120))
    if (QUESTION_START.test(normalizePersian(part))) return trimEndPunct(clip(part, 120))
  }
  return null
}

const ABSOLUTES = [
  'هیچ‌وقت',
  'هیچ وقت',
  'هیچوقت',
  'غیرممکن',
  'ممکن نیست',
  'هیچ‌کس',
  'هیچ کس',
  'هیچکس',
  'هیچ‌چیز',
  'هیچ چیز',
  'هیچچیز',
  'همیشه',
  'هرگز',
  'نباید',
  'حتماً',
  'حتما',
  'باید',
  'همه'
] as const

const SOFTEN: Record<string, string> = {
  'هیچ‌وقت': 'این روزها',
  'هیچ وقت': 'این روزها',
  'هیچوقت': 'این روزها',
  'غیرممکن': 'سخت',
  'ممکن نیست': 'آسان نیست',
  'هیچ‌کس': 'کمتر کسی',
  'هیچ کس': 'کمتر کسی',
  'هیچکس': 'کمتر کسی',
  'هیچ‌چیز': 'کمتر چیزی',
  'هیچ چیز': 'کمتر چیزی',
  'هیچچیز': 'کمتر چیزی',
  'همیشه': 'لزوماً',
  'هرگز': 'به‌ندرت',
  'نباید': 'لازم نیست',
  'حتماً': 'شاید',
  'حتما': 'شاید',
  'باید': 'می‌توانم',
  'همه': 'بسیاری'
}

const EMOTIONS: Array<{ label: string; words: string[] }> = [
  { label: 'ترس', words: ['ترس', 'می ترسم', 'میترسم', 'نگران', 'نگرانی', 'اضطراب', 'استرس', 'دلهره'] },
  { label: 'خشم', words: ['خشم', 'عصبانی', 'عصبانیت', 'حرص', 'کلافه', 'خشمگین'] },
  { label: 'غم', words: ['غم', 'غمگین', 'ناراحت', 'دلگیر', 'دلتنگی', 'گریه', 'بغض', 'افسرده', 'پوچی'] },
  { label: 'تنهایی', words: ['تنها', 'تنهایی', 'بی کس'] },
  { label: 'مهر', words: ['عشق', 'دوست دارم', 'دوستت', 'محبت', 'مهربان', 'دلبر'] },
  { label: 'امید', words: ['امید', 'آرزو', 'آرزومند'] },
  { label: 'خستگی', words: ['خسته', 'خستگی', 'فرسوده', 'بی انرژی', 'بی حوصله'] },
  { label: 'آرامش', words: ['آرامش', 'سکون', 'آسوده'] },
  { label: 'شرم', words: ['شرم', 'خجالت', 'گناه', 'تقصیر'] },
  { label: 'حسرت', words: ['حسادت', 'رشک', 'حسرت'] },
  { label: 'افتخار', words: ['افتخار', 'سربلند'] }
]

const CONFLICTS = ['با این حال', 'در عین حال', 'اگرچه', 'هرچند', 'تناقض', 'ولی', 'اما']

export interface TextFeatures {
  question: string | null
  absolute: string | null
  emotion: string | null
  conflict: string | null
  short: boolean
  words: number
}

/** Lightweight reading of a Persian thought: question, absolutes, feeling, turns. */
export function features(text: string): TextFeatures {
  const norm = normalizePersian(text)
  const words = text.split(/\s+/).filter(Boolean).length

  const absolute =
    ABSOLUTES.find((candidate) => hasWord(text, candidate)) ?? null

  let emotion: string | null = null
  for (const group of EMOTIONS) {
    if (group.words.some((word) => norm.includes(normalizePersian(word)))) {
      emotion = group.label
      break
    }
  }

  const conflict = CONFLICTS.find((word) => norm.includes(normalizePersian(word))) ?? null

  return {
    question: extractQuestion(text),
    absolute,
    emotion,
    conflict,
    short: words > 0 && words <= 8,
    words
  }
}

const WORD_CHAR = /[\p{L}\u200c]/u

/** Finds a whole word (Persian letters or ZWNJ on either side disqualify a hit). */
function indexOfWord(text: string, word: string, from = 0): number {
  let index = text.indexOf(word, from)
  while (index !== -1) {
    const before = index > 0 ? text[index - 1] : ''
    const after = text[index + word.length] ?? ''
    if (!WORD_CHAR.test(before) && !WORD_CHAR.test(after)) return index
    index = text.indexOf(word, index + 1)
  }
  return -1
}

function hasWord(text: string, word: string): boolean {
  return indexOfWord(text, word) !== -1
}

/** Softens every absolute in a sentence, e.g. «همیشه» → «لزوماً». */
export function soften(text: string): string {
  const ordered = [...ABSOLUTES].sort((a, b) => b.length - a.length)
  let out = text
  for (const candidate of ordered) {
    const replacement = SOFTEN[candidate]
    if (!replacement) continue
    let index = indexOfWord(out, candidate)
    while (index !== -1) {
      out = `${out.slice(0, index)}${replacement}${out.slice(index + candidate.length)}`
      index = indexOfWord(out, candidate, index + replacement.length)
    }
  }
  return out
}

function hashString(value: string): number {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function unit(value: string): number {
  return (hashString(value) % 10000) / 10000
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/* ── The second mind: reflection moves ───────────────────────── */

interface MoveContext {
  text: string
  rootText: string
  kw: string
  rootKw: string
  keywords: string[]
  question: string | null
  related: Thought | null
  depth: number
}

interface Move {
  key: string
  label: string
  /** Returns null when the move does not apply to this thought. */
  build: (ctx: MoveContext) => string | null
  essence: (ctx: MoveContext) => string
}

const MOVES: Move[] = [
  {
    key: 'originate',
    label: 'پرسشِ خاستگاه',
    build: () =>
      'سؤالِ من این است: این فکر از کجا آمد؟ چه چیزی — یک جمله، یک خاطره، یک بی‌خوابی — امروز درِ این اتاق را باز کرد؟',
    essence: () => 'پرسید این فکر از چه چیزِ تازه‌ای زاده شده است.'
  },
  {
    key: 'assume',
    label: 'فرضِ پنهان',
    build: (ctx) =>
      `پشتِ این جمله یک فرض ایستاده: «${ctx.kw} همان‌طور است که من می‌بینم.» اگر یک لحظه آن فرض را برداریم، جمله چه شکلی می‌شود؟`,
    essence: (ctx) => `فرضِ پنهان را روی میز گذاشت: «${ctx.kw} همان‌طور است که من می‌بینم».`
  },
  {
    key: 'oppose',
    label: 'صدای مخالف',
    build: (ctx) =>
      `بگذار یک نفر از بیرون، مهربان ولی مخالف، حرف بزند: «شاید حق با تو باشد، ولی شاید این ماجرا آن‌قدر که به نظر می‌رسد قطعی نیست؛ شاید «${ctx.kw}» هم آن‌قدر که فکر می‌کنی تعیین‌کننده نباشد.» کجای این مخالفت را نمی‌توانی قبول کنی؟ کجایش را می‌توانی؟`,
    essence: () => 'اجازه داد صدای مخالف، مهربان ولی محکم، حرفش را بزند.'
  },
  {
    key: 'shrink',
    label: 'کوچک‌کردن',
    build: () =>
      'این فکر را کوچک کن: اگر امشب فقط یک کارِ پنج‌دقیقه‌ای از آن بیرون بیاید، چه کاری است؟ لازم نیست بزرگ باشد؛ فقط باید از جایش تکان بخورد.',
    essence: () => 'خواست فکر به یک کارِ کوچکِ پنج‌دقیقه‌ای تبدیل شود.'
  },
  {
    key: 'zoom',
    label: 'نگاه از دور',
    build: (ctx) =>
      `از پنج سال بعد به این لحظه نگاه کن. آن‌وقت «${ctx.kw}» چه شکلی است؟ کوچک‌تر و کم‌اهمیت‌تر، یا تکه‌ای از یک الگوی قدیمی‌تر که باز هم سر و کله‌اش پیدا می‌شود؟`,
    essence: (ctx) => `از پنج سال بعد به «${ctx.kw}» نگاه کرد.`
  },
  {
    key: 'body',
    label: 'جای فکر در بدن',
    build: () =>
      'این فکر در بدنت کجا نشسته؟ سینه، گلو، شانه‌ها، یا معده؟ بعضی فکرها اول در بدن عوض می‌شوند، بعد در کلمه‌ها.',
    essence: () => 'پرسید این فکر در کجای بدن نشسته است.'
  },
  {
    key: 'metaphor',
    label: 'استعاره',
    build: () =>
      'اگر این فکر یک چیزِ بیرونی بود، چه بود؟ دری که نیمه‌باز مانده، چراغی که یادت رفته خاموش کنی، یا جاده‌ای که سرِ پیچ گم شده؟ استعاره‌اش را کامل کن؛ جواب اغلب همان‌جا خوابیده است.',
    essence: () => 'فکر را به یک چیزِ بیرونی تشبیه کرد تا شکلش دیده شود.'
  },
  {
    key: 'cost',
    label: 'ترازوی هزینه و فایده',
    build: () =>
      'این فکر چه چیزی از تو می‌گیرد و چه چیزی به تو می‌دهد؟ اگر ترازویش را بگذاریم روی میز، کدام کفه سنگین‌تر است؟',
    essence: () => 'ترازوی هزینه و فایده را وسط گذاشت.'
  },
  {
    key: 'related',
    label: 'پیوند با فکرِ قبلی',
    build: (ctx) =>
      ctx.related
        ? `این را قبلاً هم گفته‌ای، در گوشهٔ دیگری از همین مغز: «${clip(ctx.related.text, 70)}». شبیه همان‌جاست؛ این بار چه چیزی عوض شده که دوباره این‌جا ایستاده‌ای؟`
        : null,
    essence: (ctx) =>
      ctx.related
        ? `این فکر را به «${clip(ctx.related.text, 54)}» وصل کرد.`
        : 'یک فکرِ قدیمی را به یاد آورد.'
  },
  {
    key: 'witness',
    label: 'شاهدِ بیرونی',
    build: () =>
      'اگر همین حالا کسی این جمله را از تو بشنود و فقط بگوید «بیشتر بگو»، تو چه اضافه می‌کردی؟ همان چیزی که اضافه می‌شود، معمولاً اصلِ فکر است.',
    essence: () => 'پرسید اگر کسی بگوید «بیشتر بگو»، چه اضافه می‌کردی.'
  }
]

const MOVE_LABELS: Record<string, string> = Object.fromEntries(
  MOVES.map((move) => [move.key, move.label])
)

/** Human label of a reflection move, e.g. «صدای مخالف». */
export function moveLabel(key?: string): string {
  return (key && MOVE_LABELS[key]) || 'نگاهِ تازه'
}

function findRelated(
  text: string,
  history: Thought[],
  threadId: string
): Thought | null {
  const mine = new Set(keywords(text, 6).map((word) => normalizePersian(word)))
  if (!mine.size) return null
  let best: Thought | null = null
  let bestScore = 0
  for (const thought of history) {
    if (thought.threadId === threadId) continue
    if (thought.role === 'other') continue
    const theirs = new Set(
      keywords(thought.text, 6).map((word) => normalizePersian(word))
    )
    let shared = 0
    for (const word of mine) if (theirs.has(word)) shared += 1
    if (!shared) continue
    const score = shared + (thought.role === 'seed' ? 0.5 : 0.2) + (thought.guest ? 0.1 : 0)
    if (score > bestScore) {
      best = thought
      bestScore = score
    }
  }
  return best
}

function observation(feats: TextFeatures, kw: string): string {
  if (feats.absolute) {
    return `کلمهٔ «${feats.absolute}» مثل یک میخ، جمله را به زمین کوبیده؛ اگر موقتاً جایش بگذاریم «فعلاً» یا «در این روزها»، فکر تکان می‌خورد.`
  }
  if (feats.question) {
    return `سؤالی که تهش نشسته — «${feats.question}» — معمولاً جوابِ ساده ندارد؛ دنبالِ جوابی است که هنوز جرئتِ گفتنش را نداری.`
  }
  if (feats.emotion) {
    return `زیرِ کلمه‌ها یک حس هست: ${feats.emotion}. اسم گذاشتن روی حس نصفِ کار است؛ نصفِ دیگرش این است که ببینی آن حس از تو چه می‌خواهد.`
  }
  if (feats.conflict) {
    return `یک «${feats.conflict}» در این جمله قایم شده؛ یعنی هر دو طرفِ فکر راست می‌گویند.`
  }
  if (feats.short) {
    return 'کوتاه نوشتی و همین کوتاهی، فکر را صیقل داده؛ بعضی فکرها تا خلاصه نشوند وزنشان معلوم نمی‌شود.'
  }
  return `چیزی که در این جمله وزن بیشتری دارد «${kw}» است؛ بقیهٔ کلمه‌ها دورِ همین می‌چرخند.`
}

const OPENERS = [
  (snippet: string) => `«${snippet}» را دوباره خواندم.`,
  (snippet: string) => `نشستم روبه‌رویِ این جمله: «${snippet}».`,
  (snippet: string, kw: string) => `این را که می‌خوانم، ذهنم روی «${kw}» گیر کرد: «${snippet}».`,
  (snippet: string) => `«${snippet}» — اجازه بده اول درست بشنومش.`,
  (snippet: string) => `«${snippet}» را گذاشتم وسط میز و از دو طرف نگاهش کردم.`
]

const ROOT_BACK_LINES = [
  (rootKw: string) => `و ته‌نشستِ همه‌اش برمی‌گردد به «${rootKw}».`,
  (rootKw: string) => `تهِ حلقه هنوز همان «${rootKw}» است.`,
  (rootKw: string) => `و باز هم رسیدیم به «${rootKw}».`
]

export interface ReflectContext {
  /** The thought being reflected on. */
  text: string
  rootText: string
  threadTexts: string[]
  depth: number
  history: Thought[]
  threadId: string
  /** Stable seed for this turn, so the same input always yields the same reply. */
  seed: string
  avoidMove?: string
}

export interface Reflection {
  text: string
  move: string
  gist: string
}

/** The second mind answers a thought: mirror, observation, one move. */
export function reflect(ctx: ReflectContext): Reflection {
  const norm = normalizePersian(ctx.text)
  const feats = features(ctx.text)
  const ownKeywords = keywords(ctx.text, 4)
  const threadKeywords = keywords(ctx.threadTexts.join(' '), 5)
  const kw = ownKeywords[0] ?? threadKeywords[0] ?? keywords(ctx.rootText, 1)[0] ?? 'این فکر'
  const rootKw = keywords(ctx.rootText, 1)[0] ?? kw
  const related = findRelated(ctx.text, ctx.history, ctx.threadId)
  const snippet = keySentence(ctx.text)

  const moveCtx: MoveContext = {
    text: ctx.text,
    rootText: ctx.rootText,
    kw,
    rootKw,
    keywords: ownKeywords,
    question: feats.question,
    related,
    depth: ctx.depth
  }

  const applicable = MOVES.filter((move) => move.key !== 'related' || related)
  const start = hashString(`${ctx.seed}|${norm.slice(0, 80)}`) % applicable.length
  let chosen = applicable[start]
  for (let offset = 0; offset < applicable.length; offset += 1) {
    const candidate = applicable[(start + offset) % applicable.length]
    if (candidate.key === ctx.avoidMove) continue
    if (candidate.build(moveCtx)) {
      chosen = candidate
      break
    }
  }
  const moveText = chosen.build(moveCtx) ?? applicable[start].build(moveCtx) ?? ''

  const opener =
    OPENERS[hashString(`${ctx.seed}|open`) % OPENERS.length](clip(snippet, 96), kw)
  const obs = observation(feats, kw)
  const back =
    ctx.depth >= 1
      ? ` ${ROOT_BACK_LINES[hashString(`${ctx.seed}|back`) % ROOT_BACK_LINES.length](rootKw)}`
      : ''

  return {
    text: `${opener} ${obs}${back} ${moveText}`.replace(/\s+/g, ' ').trim(),
    move: chosen.key,
    gist: clip(chosen.essence(moveCtx), 130)
  }
}

/* ── Threads and turns ───────────────────────────────────────── */

/** Same-thread turns, in the order they were thought. */
export function getThreadThoughts(thoughts: Thought[], threadId: string): Thought[] {
  return thoughts.filter((thought) => thought.threadId === threadId)
}

export interface ThreadSummary {
  id: string
  root: Thought
  count: number
  updatedAt: number
  keywords: string[]
  guest: boolean
}

/** Every thread, newest activity first. */
export function getThreads(thoughts: Thought[]): ThreadSummary[] {
  const groups = new Map<string, Thought[]>()
  for (const thought of thoughts) {
    const list = groups.get(thought.threadId)
    if (list) list.push(thought)
    else groups.set(thought.threadId, [thought])
  }
  const summaries: ThreadSummary[] = []
  for (const [id, turns] of groups) {
    const root = turns.find((turn) => turn.role === 'seed') ?? turns[0]
    if (!root) continue
    summaries.push({
      id,
      root,
      count: turns.length,
      updatedAt: Math.max(...turns.map((turn) => turn.createdAt)),
      keywords: keywords(
        turns
          .filter((turn) => turn.role !== 'other')
          .map((turn) => turn.text)
          .join(' '),
        3
      ),
      guest: Boolean(root.guest)
    })
  }
  return summaries.sort((a, b) => b.updatedAt - a.updatedAt)
}

export interface CreateThreadOptions {
  now: number
  threadId: string
  seedId: string
  guest?: boolean
}

/** Starts a fresh thread with the author's first thought. */
export function createThread(
  state: FekrgahState,
  text: string,
  opts: CreateThreadOptions
): FekrgahState {
  const clean = clip(text, MAX_THOUGHT_LENGTH)
  if (!clean || state.thoughts.length >= MAX_THOUGHTS) return state
  if (state.thoughts.some((thought) => thought.id === opts.seedId)) return state
  const seed: Thought = {
    id: opts.seedId,
    threadId: opts.threadId,
    parentId: null,
    role: 'seed',
    text: clean,
    createdAt: opts.now,
    depth: 0,
    ...(opts.guest ? { guest: true } : {})
  }
  return {
    thoughts: [...state.thoughts, seed],
    activeThreadId: opts.threadId,
    activeThoughtId: opts.seedId
  }
}

/** Adds the author's answer as the next turn of a thread. */
export function addYourReply(
  state: FekrgahState,
  threadId: string,
  text: string,
  opts: { now: number; id: string }
): FekrgahState {
  const clean = clip(text, MAX_THOUGHT_LENGTH)
  const turns = getThreadThoughts(state.thoughts, threadId)
  if (!clean || !turns.length || state.thoughts.length >= MAX_THOUGHTS) return state
  if (state.thoughts.some((thought) => thought.id === opts.id)) return state
  const parent = turns[turns.length - 1]
  const reply: Thought = {
    id: opts.id,
    threadId,
    parentId: parent.id,
    role: 'you',
    text: clean,
    createdAt: opts.now,
    depth: parent.depth + 1
  }
  return {
    thoughts: [...state.thoughts, reply],
    activeThreadId: threadId,
    activeThoughtId: reply.id
  }
}

/** Lets the second mind reflect on the latest turn (the looping heart). */
export function reflectOnLast(
  state: FekrgahState,
  threadId: string,
  now: number,
  id: string
): FekrgahState {
  const turns = getThreadThoughts(state.thoughts, threadId)
  if (!turns.length || state.thoughts.length >= MAX_THOUGHTS) return state
  if (state.thoughts.some((thought) => thought.id === id)) return state
  const parent = turns[turns.length - 1]
  const root = turns[0]
  let avoidMove: string | undefined
  for (let index = turns.length - 1; index >= 0; index -= 1) {
    if (turns[index].role === 'other' && turns[index].move) {
      avoidMove = turns[index].move
      break
    }
  }
  const reflection = reflect({
    text: parent.text,
    rootText: root.text,
    threadTexts: turns.map((turn) => turn.text),
    depth: parent.depth,
    history: state.thoughts,
    threadId,
    seed: `${threadId}:${parent.id}:${parent.depth}`,
    avoidMove
  })
  const reply: Thought = {
    id,
    threadId,
    parentId: parent.id,
    role: 'other',
    text: reflection.text,
    createdAt: now,
    depth: parent.depth + 1,
    move: reflection.move,
    gist: reflection.gist
  }
  return {
    thoughts: [...state.thoughts, reply],
    activeThreadId: threadId,
    activeThoughtId: id
  }
}

export function canAddThought(state: FekrgahState): boolean {
  return state.thoughts.length < MAX_THOUGHTS
}

/* ── Giving the thought back to its author ───────────────────── */

export interface ExplanationTurn {
  label: string
  text: string
}

export interface Explanation {
  headline: string
  restatement: string
  journey: ExplanationTurn[]
  themes: string[]
  returnLine: string
  fullText: string
}

/** Dresses a thread as a written answer back to whoever thought it. */
export function explainThread(thread: Thought[]): Explanation | null {
  if (!thread.length) return null
  const root = thread.find((turn) => turn.role === 'seed') ?? thread[0]
  const others = thread.filter((turn) => turn.role === 'other')
  const yours = thread.filter((turn) => turn.role === 'you')
  const allText = thread.map((turn) => turn.text).join(' ')
  const humanText = thread
    .filter((turn) => turn.role !== 'other')
    .map((turn) => turn.text)
    .join(' ')
  // Themes come from what the person actually wrote; the engine's own phrasing
  // («جمله»، «می‌گیرد» …) must not light up as a neuron.
  const themes = keywords(humanText, 5)
  if (!themes.length) themes.push(...keywords(allText, 5))
  const firstKw = themes[0] ?? keywords(root.text, 1)[0] ?? 'این فکر'
  const headline =
    themes.length >= 2 ? `از «${themes[0]}» تا «${themes[1]}»` : `حولِ «${firstKw}»`

  const rootFeats = features(root.text)
  const question = rootFeats.question
  let restatement = `تو این فکر را گذاشتی: «${trimEndPunct(clip(root.text, 200))}»`
  const rootHasMark = /[?؟]/.test(root.text)
  if (question && !rootHasMark) restatement += ` و پرسیدی: «${question}»`
  if (yours.length) {
    const lastYou = yours[yours.length - 1]
    restatement += `؛ بعد خودت ${faDigits(yours.length)} بار دستش گرفتی و جلوترش بردی. آخرین جمله‌ات این بود: «${trimEndPunct(clip(lastYou.text, 140))}».`
  } else {
    restatement += '.'
  }

  const journey: ExplanationTurn[] = others.map((thought, index) => ({
    label: `دورِ ${faDigits(index + 1)} · ${moveLabel(thought.move)}`,
    text: thought.gist ?? clip(keySentence(thought.text), 110)
  }))

  const last = thread[thread.length - 1]
  const lastQuestion = extractQuestion(last.text)
  let returnLine: string
  if (question) {
    const extra =
      lastQuestion && lastQuestion !== question ? ` و آخرین لایه‌اش این است: «${lastQuestion}»` : ''
    returnLine = `سؤالت هنوز جوابِ قطعی ندارد، ولی دیگر تنها و بی‌شکل نیست: «${question}» حالا چند لایه دارد${extra}. جوابش را نه در یک جمله، در همان کاری پیدا می‌کنی که این دورها نشانت داد.`
  } else if (rootFeats.absolute) {
    returnLine = `جمله‌ات را کمی نرم‌تر پس می‌دهم، نه به‌جای تو، فقط برای اینکه گزینه‌هایت یکی نباشد: «${clip(soften(root.text), 160)}».`
  } else {
    returnLine = `آنچه گذاشتی در این حلقه هم کوچک‌تر شد و هم روشن‌تر؛ حالا برگردانش به خودت: «${clip(keySentence(root.text), 150)}» — این بار از فاصله‌ای که خودت با این حلقه ساختی.`
  }
  const fullText = [
    `فکرگاه — ${site.title}`,
    '',
    `فکرِ تو: ${root.text}`,
    ...(journey.length
      ? [
          '',
          'چه مسیری رفت:',
          ...journey.map(
            (turn, index) => `${faDigits(index + 1)}. ${turn.label} — ${turn.text}`
          )
        ]
      : []),
    ...(themes.length ? ['', `نورون‌های روشن: ${themes.join('، ')}`] : []),
    '',
    `آنچه برایت می‌ماند: ${returnLine}`,
    '',
    `${site.url}/fekrgah`
  ].join('\n')

  return { headline, restatement, journey, themes, returnLine, fullText }
}

export interface FekrgahStats {
  thoughts: number
  threads: number
  loops: number
  links: number
}

/** Counter values for the brain header; `crossLinks` comes from the graph. */
export function getStats(thoughts: Thought[], crossLinks = 0): FekrgahStats {
  return {
    thoughts: thoughts.length,
    threads: new Set(thoughts.map((thought) => thought.threadId)).size,
    loops: thoughts.filter((thought) => thought.role === 'other').length,
    links:
      thoughts.filter((thought) => thought.parentId !== null).length + Math.max(0, crossLinks)
  }
}

const timeFormatter = new Intl.DateTimeFormat('fa-IR', {
  hour: '2-digit',
  minute: '2-digit'
})
const dayFormatter = new Intl.DateTimeFormat('fa-IR', {
  day: 'numeric',
  month: 'short'
})

/** «۱۴:۳۲» for today, «۲۵ آذر · ۱۴:۳۲» otherwise. */
export function formatThoughtTime(timestamp: number, now = Date.now()): string {
  try {
    const date = new Date(timestamp)
    const sameDay = new Date(now).toDateString() === date.toDateString()
    return sameDay
      ? timeFormatter.format(date)
      : `${dayFormatter.format(date)} · ${timeFormatter.format(date)}`
  } catch {
    return ''
  }
}

/* ── Sharing a thread through the URL ────────────────────────── */

const UNIT_SEP = '\u001f'
const MAX_SHARED_TURNS = 6

/**
 * Encodes the turns someone wants to hand over (their thought, or — on a
 * thread that arrived from elsewhere — their answers) into a URL-safe token.
 * The receiver's own second mind reflects on them again, so the loop stays
 * alive on their side and a reply can travel back the same way.
 */
export function encodePayload(texts: string[]): string | null {
  const clean = texts
    .map((text) => clip(text, MAX_THOUGHT_LENGTH).replace(/\u001f/g, ' '))
    .filter(Boolean)
  if (!clean.length) return null
  const kept: string[] = [clean[0]]
  for (let index = 1; index < clean.length && kept.length < MAX_SHARED_TURNS; index += 1) {
    const candidate = [...kept, clean[index]]
    if (candidate.join(UNIT_SEP).length > SHARE_TEXT_BUDGET) break
    kept.push(clean[index])
  }
  try {
    const bytes = new TextEncoder().encode(kept.join(UNIT_SEP))
    let binary = ''
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte)
    })
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  } catch {
    return null
  }
}

/** Decodes a shared URL token back into root + reply texts. */
export function decodePayload(token: string): string[] | null {
  if (!token || token.length > 4096) return null
  try {
    const base = token.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base + '='.repeat((4 - (base.length % 4)) % 4)
    const binary = atob(padded)
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0))
    const raw = new TextDecoder().decode(bytes)
    const texts = raw
      .split(UNIT_SEP)
      .map((text) => text.trim())
      .filter(Boolean)
      .slice(0, MAX_SHARED_TURNS)
      .map((text) => clip(text, MAX_THOUGHT_LENGTH))
    return texts.length ? texts : null
  } catch {
    return null
  }
}

/** Lands a shared thought in this browser as a guest thread. */
export function importTexts(
  state: FekrgahState,
  texts: string[],
  opts: { now: number; makeId: () => string }
): FekrgahState {
  const rootText = clip(texts[0] ?? '', MAX_THOUGHT_LENGTH)
  if (!rootText) return state
  const existing = state.thoughts.find(
    (thought) => thought.role === 'seed' && thought.guest && thought.text === rootText
  )
  if (existing) {
    return {
      ...state,
      activeThreadId: existing.threadId,
      activeThoughtId: existing.id
    }
  }
  if (state.thoughts.length >= MAX_THOUGHTS) return state

  let next = createThread(state, rootText, {
    now: opts.now,
    threadId: opts.makeId(),
    seedId: opts.makeId(),
    guest: true
  })
  const threadId = next.activeThreadId
  if (!threadId) return state
  let clock = opts.now
  for (const text of texts.slice(1)) {
    clock += 1
    next = addYourReply(next, threadId, text, { now: clock, id: opts.makeId() })
  }
  clock += 1
  next = reflectOnLast(next, threadId, clock, opts.makeId())
  const turns = getThreadThoughts(next.thoughts, threadId)
  return { ...next, activeThreadId: threadId, activeThoughtId: turns[turns.length - 1]?.id ?? null }
}

/* ── Persistence ─────────────────────────────────────────────── */

function sanitizeThought(raw: unknown): Thought | null {
  if (!raw || typeof raw !== 'object') return null
  const entry = raw as Record<string, unknown>
  const id = typeof entry.id === 'string' && entry.id.trim() ? entry.id.trim().slice(0, 64) : ''
  const threadId =
    typeof entry.threadId === 'string' && entry.threadId.trim()
      ? entry.threadId.trim().slice(0, 64)
      : ''
  const role: TurnRole | null =
    entry.role === 'seed' || entry.role === 'you' || entry.role === 'other' ? entry.role : null
  const text = typeof entry.text === 'string' ? clip(entry.text, MAX_THOUGHT_LENGTH) : ''
  const createdAt =
    typeof entry.createdAt === 'number' && Number.isFinite(entry.createdAt)
      ? entry.createdAt
      : 0
  const depth =
    typeof entry.depth === 'number' && Number.isFinite(entry.depth)
      ? Math.max(0, Math.min(200, Math.round(entry.depth)))
      : 0
  if (!id || !threadId || !role || !text) return null
  return {
    id,
    threadId,
    parentId:
      typeof entry.parentId === 'string' && entry.parentId.trim()
        ? entry.parentId.trim().slice(0, 64)
        : null,
    role,
    text,
    createdAt,
    depth,
    ...(typeof entry.move === 'string' && entry.move ? { move: entry.move.slice(0, 32) } : {}),
    ...(typeof entry.gist === 'string' && entry.gist ? { gist: clip(entry.gist, 160) } : {}),
    ...(entry.guest === true ? { guest: true } : {})
  }
}

/** Validates anything read from storage or a token before trusting it. */
export function sanitizeState(raw: unknown): FekrgahState {
  if (!raw || typeof raw !== 'object') return emptyState
  const entry = raw as Record<string, unknown>
  const list = Array.isArray(entry.thoughts) ? entry.thoughts : []
  const thoughts: Thought[] = []
  const ids = new Set<string>()
  const seeded = new Set<string>()
  for (const item of list) {
    if (thoughts.length >= MAX_THOUGHTS) break
    const thought = sanitizeThought(item)
    if (!thought || ids.has(thought.id)) continue
    if (thought.role === 'seed') {
      if (seeded.has(thought.threadId)) continue
      seeded.add(thought.threadId)
    } else if (!seeded.has(thought.threadId)) {
      continue
    }
    ids.add(thought.id)
    thoughts.push(thought)
  }
  const threadIds = new Set(thoughts.map((thought) => thought.threadId))
  const activeThreadId =
    typeof entry.activeThreadId === 'string' && threadIds.has(entry.activeThreadId)
      ? entry.activeThreadId
      : null
  const activeThoughtId =
    typeof entry.activeThoughtId === 'string' &&
    thoughts.some(
      (thought) => thought.id === entry.activeThoughtId && thought.threadId === activeThreadId
    )
      ? entry.activeThoughtId
      : null
  return { thoughts, activeThreadId, activeThoughtId }
}

/** Reads the saved brain from localStorage; safe to call on the server. */
export function loadState(): FekrgahState {
  if (typeof window === 'undefined') return emptyState
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState
    return sanitizeState(JSON.parse(raw) as unknown)
  } catch {
    return emptyState
  }
}

export function saveState(state: FekrgahState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Private mode or full storage: the brain still works for this visit.
  }
}

/* ── Copy the board uses ─────────────────────────────────────── */

export const starters: string[] = [
  'امشب یک فکر اذیتم می‌کند و نمی‌دانم چرا…',
  'چیزی که فکر می‌کنم درست است، اما دلم قبولش نمی‌کند.',
  'به کسی فکر می‌کنم که دیگر نیست.',
  'چرا این روزها همه‌چیز تکراری شده؟',
  'اگر قرار بود فقط یک چیز را عوض کنم، چه بود؟',
  'یک سؤال که جوابش را نمی‌دانم و از پرسیدنش می‌ترسم.'
]

export const thinkingLines: string[] = [
  'هم‌فکر دارد این جمله را از دو طرف نگاه می‌کند…',
  'یک نورون روشن شد؛ دارد سراغ بعدی می‌رود…',
  'هم‌فکر فرض‌های پنهان را روی میز می‌گذارد…',
  'کمی سکوت؛ فکر دارد از زاویهٔ دیگری برمی‌گردد…',
  'دارد دنبال پیوندِ این فکر با نورون‌های قدیمی می‌گردد…'
]
