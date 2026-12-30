// Game-theoretic scenarios for the partners charter ("آزمایشگاه تعادل").
// Pure functions only: the charter page is a client component that imports
// this file directly, so nothing here may touch Node APIs.
//
// Conventions
// - A 2x2 game has a row player and a column player. `payoffs[r][c]` is
//   [rowPlayerPayoff, columnPlayerPayoff].
// - Payoffs are illustrative utility units, chosen to make the structure of
//   each game obvious, not to measure a real relationship.

import { faDigits } from './persian'

export type Payoffs = [number, number]
export type StrategyPair = [string, string]

export interface Matrix2x2 {
  rows: StrategyPair
  cols: StrategyPair
  payoffs: [[Payoffs, Payoffs], [Payoffs, Payoffs]]
}

export interface CellMark {
  /** Row player's action in this cell is a best response to the column action. */
  rowBest: boolean
  /** Column player's action in this cell is a best response to the row action. */
  colBest: boolean
  /** Both are best responses: a pure Nash equilibrium. */
  nash: boolean
}

export interface MixedEquilibrium {
  /** Probability the row player puts on `rows[0]`. */
  p: number
  /** Probability the column player puts on `cols[0]`. */
  q: number
  rowPayoff: number
  colPayoff: number
}

export interface Analysis2x2 {
  marks: [CellMark[], CellMark[]]
  pure: { row: 0 | 1; col: 0 | 1 }[]
  mixed: MixedEquilibrium | null
  rowStrictDominant: 0 | 1 | null
  colStrictDominant: 0 | 1 | null
  rowWeaklyDominant: 0 | 1 | null
  colWeaklyDominant: 0 | 1 | null
}

const EPS = 1e-9

/** Persian number with a controlled number of decimals, e.g. faNum(0.5) → «۰٫۵». */
export function faNum(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—'
  const fixed = Math.abs(value).toFixed(digits)
  const trimmed = digits > 0 ? fixed.replace(/\.?0+$/, '') || '0' : fixed
  const isZero = Number(trimmed) === 0
  const sign = value < 0 && !isZero ? '−' : ''
  return `${sign}${faDigits((isZero ? '0' : trimmed).replace('.', '٫'))}`
}

/** Percentage in Persian digits, e.g. faPercent(0.5) → «۵۰٪». */
export function faPercent(ratio: number, digits = 0): string {
  return `${faNum(ratio * 100, digits)}٪`
}

function bestResponse(first: number, second: number): { first: boolean; second: boolean } {
  if (first > second + EPS) return { first: true, second: false }
  if (second > first + EPS) return { first: false, second: true }
  return { first: true, second: true }
}

/** Best responses, pure Nash equilibria, mixed equilibrium and dominance. */
export function analyze2x2(game: Matrix2x2): Analysis2x2 {
  const { payoffs } = game

  const rowBest = [
    [false, false],
    [false, false]
  ]
  for (let c = 0; c < 2; c += 1) {
    const br = bestResponse(payoffs[0][c][0], payoffs[1][c][0])
    rowBest[0][c] = br.first
    rowBest[1][c] = br.second
  }

  const colBest = [
    [false, false],
    [false, false]
  ]
  for (let r = 0; r < 2; r += 1) {
    const br = bestResponse(payoffs[r][0][1], payoffs[r][1][1])
    colBest[r][0] = br.first
    colBest[r][1] = br.second
  }

  const marks: [CellMark[], CellMark[]] = [
    [
      {
        rowBest: rowBest[0][0],
        colBest: colBest[0][0],
        nash: rowBest[0][0] && colBest[0][0]
      },
      {
        rowBest: rowBest[0][1],
        colBest: colBest[0][1],
        nash: rowBest[0][1] && colBest[0][1]
      }
    ],
    [
      {
        rowBest: rowBest[1][0],
        colBest: colBest[1][0],
        nash: rowBest[1][0] && colBest[1][0]
      },
      {
        rowBest: rowBest[1][1],
        colBest: colBest[1][1],
        nash: rowBest[1][1] && colBest[1][1]
      }
    ]
  ]

  const pure: { row: 0 | 1; col: 0 | 1 }[] = []
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 2; c += 1) {
      if (marks[r][c].nash) pure.push({ row: r as 0 | 1, col: c as 0 | 1 })
    }
  }

  // 2x2 mixed equilibrium: each player mixes to make the other indifferent.
  const a = payoffs[0][0][0]
  const b = payoffs[0][1][0]
  const cc = payoffs[1][0][0]
  const d = payoffs[1][1][0]
  const e = payoffs[0][0][1]
  const f = payoffs[0][1][1]
  const g = payoffs[1][0][1]
  const h = payoffs[1][1][1]

  const denomQ = a - b - cc + d // q = (d - b) / ((a - c) + (d - b))
  const denomP = e - g - f + h // p = (h - g) / ((e - g) + (h - f))

  let mixed: MixedEquilibrium | null = null
  if (Math.abs(denomQ) > EPS && Math.abs(denomP) > EPS) {
    const q = (d - b) / denomQ
    const p = (h - g) / denomP
    if (p > EPS && p < 1 - EPS && q > EPS && q < 1 - EPS) {
      mixed = {
        p,
        q,
        rowPayoff: q * a + (1 - q) * b,
        colPayoff: p * e + (1 - p) * g
      }
    }
  }

  const rowStrictDominant = a > cc + EPS && b > d + EPS ? 0 : cc > a + EPS && d > b + EPS ? 1 : null
  const rowWeaklyDominant =
    a >= cc - EPS && b >= d - EPS && (a > cc + EPS || b > d + EPS)
      ? 0
      : cc >= a - EPS && d >= b - EPS && (cc > a + EPS || d > b + EPS)
        ? 1
        : null
  const colStrictDominant = e > f + EPS && g > h + EPS ? 0 : f > e + EPS && h > g + EPS ? 1 : null
  const colWeaklyDominant =
    e >= f - EPS && g >= h - EPS && (e > f + EPS || g > h + EPS)
      ? 0
      : f >= e - EPS && h >= g - EPS && (f > e + EPS || h > g + EPS)
        ? 1
        : null

  return {
    marks,
    pure,
    mixed,
    rowStrictDominant,
    colStrictDominant,
    rowWeaklyDominant,
    colWeaklyDominant
  }
}

/* ────────────────────────────────────────────────────────────────
   1. شفافیت — prisoner's dilemma, one-shot vs repeated
   ──────────────────────────────────────────────────────────────── */

export const PD = {
  /** Both open up (cooperate). */
  reward: 3,
  /** Temptation to hide while the other opens up. */
  temptation: 5,
  /** Opened up alone while the other hid. */
  sucker: 0,
  /** Both hide. */
  punishment: 1
} as const

export function transparencyGame(): Matrix2x2 {
  return {
    rows: ['باز می‌کند', 'پنهان می‌کند'],
    cols: ['باز می‌کند', 'پنهان می‌کند'],
    payoffs: [
      [
        [PD.reward, PD.reward],
        [PD.sucker, PD.temptation]
      ],
      [
        [PD.temptation, PD.sucker],
        [PD.punishment, PD.punishment]
      ]
    ]
  }
}

/** Discount factor at which grim-trigger cooperation becomes an equilibrium. */
export function pdThreshold(): number {
  return (PD.temptation - PD.reward) / (PD.temptation - PD.punishment)
}

export function pdCooperateForever(delta: number): number {
  return PD.reward / (1 - delta)
}

export function pdDefectOnce(delta: number): number {
  return PD.temptation + (delta * PD.punishment) / (1 - delta)
}

/** Finitely repeated PD with a known last round: backward induction unravels it. */
export function pdFiniteTotal(rounds: number): { defect: number; cooperate: number } {
  return { defect: rounds * PD.punishment, cooperate: rounds * PD.reward }
}

/** True when grim-trigger cooperation can be sustained at this discount factor. */
export function pdGrimSustained(delta: number): boolean {
  return delta >= pdThreshold() - 1e-7
}

/**
 * Payoff from cooperating until the final round and defecting there. Useful as
 * the "if only the last round were the exception" benchmark in a known horizon.
 */
export function pdCoopUntilLast(rounds: number): number {
  return Math.max(0, rounds - 1) * PD.reward + PD.temptation
}

/* ────────────────────────────────────────────────────────────────
   2. مزرعه — stag hunt (coordination)
   ──────────────────────────────────────────────────────────────── */

export const SH = {
  bothInvest: 5,
  investAlone: 0,
  safeAgainstInvestor: 3,
  bothSafe: 2
} as const

export function farmGame(): Matrix2x2 {
  return {
    rows: ['سرمایه‌گذاری می‌کند', 'جانب احتیاط'],
    cols: ['سرمایه‌گذاری می‌کند', 'جانب احتیاط'],
    payoffs: [
      [
        [SH.bothInvest, SH.bothInvest],
        [SH.investAlone, SH.safeAgainstInvestor]
      ],
      [
        [SH.safeAgainstInvestor, SH.investAlone],
        [SH.bothSafe, SH.bothSafe]
      ]
    ]
  }
}

/** Expected payoff of investing when the partner is believed to invest with probability p. */
export function farmInvestExpected(p: number): number {
  return p * SH.bothInvest + (1 - p) * SH.investAlone
}

/** Expected payoff of playing safe against the same belief. */
export function farmSafeExpected(p: number): number {
  return p * SH.safeAgainstInvestor + (1 - p) * SH.bothSafe
}

/** Belief above which investing beats playing safe. */
export function farmThreshold(): number {
  const numerator = SH.bothSafe - SH.investAlone
  const denominator =
    SH.bothInvest - SH.investAlone - SH.safeAgainstInvestor + SH.bothSafe
  return numerator / denominator
}

/* ────────────────────────────────────────────────────────────────
   3. نردبان تشدید — chicken / hawk-dove
   ──────────────────────────────────────────────────────────────── */

export interface LadderParams {
  /** Prize for escalating while the other backs down (status, feeling right). */
  v: number
  /** Cost of a mutual crash. */
  c: number
  /** Face lost by backing down against an escalator. */
  f: number
}

export function ladderGame({ v, c, f }: LadderParams): Matrix2x2 {
  return {
    rows: ['تشدید می‌کند', 'عقب می‌کشد'],
    cols: ['تشدید می‌کند', 'عقب می‌کشد'],
    payoffs: [
      [
        [-c, -c],
        [v, -f]
      ],
      [
        [-f, v],
        [0, 0]
      ]
    ]
  }
}

/** Symmetric mixing probability in the interior equilibrium, clamped to [0, 1]. */
export function ladderMixing({ v, c, f }: LadderParams): number {
  if (v <= 0) return 0
  const denom = v + c - f
  if (denom <= EPS) return 1
  return Math.max(0, Math.min(1, v / denom))
}

/** Expected payoff of each player when both escalate with probability p. */
export function ladderExpected({ v, c, f }: LadderParams): number {
  const p = ladderMixing({ v, c, f })
  return p * -c + (1 - p) * v
}

/* ────────────────────────────────────────────────────────────────
   4. پلاک مکس — costly signalling (Spence screening, reduced form)
   ──────────────────────────────────────────────────────────────── */

export interface SignalParams {
  /** Benefit of being trusted. */
  benefit: number
  /** Cost of the signal for the committed type. */
  costLow: number
  /** Cost of the signal for the wavering type. */
  costHigh: number
  /** Prior probability that a random partner is committed. */
  prior: number
}

export type SignalRegime = 'none' | 'separating' | 'crowded'

export function signalRegime({ benefit, costLow, costHigh }: SignalParams): SignalRegime {
  if (benefit <= costLow + EPS) return 'none'
  if (benefit < costHigh - EPS) return 'separating'
  return 'crowded'
}

/**
 * Probability a signer is committed. In the separating regime only the
 * committed type signs, so the signal is fully revealing; in the pooling
 * regimes the signal carries no information and the posterior stays at the prior.
 */
export function signalPosterior(params: SignalParams): number {
  return signalRegime(params) === 'separating' ? 1 : params.prior
}

/** Which type signs in equilibrium. */
export function signalSigners(params: SignalParams): { low: boolean; high: boolean } {
  const regime = signalRegime(params)
  if (regime === 'separating') return { low: true, high: false }
  if (regime === 'crowded') return { low: true, high: true }
  return { low: false, high: false }
}

/** Payoff of each type when it signs and is believed (separating benchmark). */
export function signalPayoff(params: SignalParams, type: 'low' | 'high'): number {
  return params.benefit - (type === 'low' ? params.costLow : params.costHigh)
}

/* ────────────────────────────────────────────────────────────────
   5. باغچهٔ میسلیومی — public goods with 3 partners and an audit
   ──────────────────────────────────────────────────────────────── */

export const GARDEN = {
  players: 3,
  /** Return each player gets from every single act of tending. */
  returnPerContribution: 1.5,
  /** Private cost of tending. */
  cost: 2
} as const

export interface GardenParams {
  /** Probability that a free-rider is caught. */
  q: number
  /** Cost of being caught, in utility units. */
  fine: number
}

/** Private gain from riding free while others tend: cost − returnPerContribution. */
export function gardenFreeRideGain(): number {
  return GARDEN.cost - GARDEN.returnPerContribution
}

/** Expected fine that exactly cancels the free-riding gain. */
export function gardenThresholdQ(fine: number): number {
  if (fine <= 0) return 1
  return Math.min(1, gardenFreeRideGain() / fine)
}

/** True when the expected fine is large enough to make tending a (weakly) dominant strategy. */
export function gardenDeterred({ q, fine }: GardenParams): boolean {
  return q * fine > gardenFreeRideGain() + EPS
}

export interface GardenRow {
  /** How many of the other two partners tend. */
  others: number
  tend: number
  freeRide: number
  freeRideBest: boolean
  tendBest: boolean
}

/**
 * Payoff from tending vs riding free, by how many of the other two partners
 * tend, including the expected fine for a free-rider. A profile is a Nash
 * equilibrium when every player's action is a best response to the others'.
 */
export function gardenRows({ q, fine }: GardenParams): GardenRow[] {
  const r = GARDEN.returnPerContribution
  const c = GARDEN.cost
  const rows: GardenRow[] = []
  for (let others = 0; others <= GARDEN.players - 1; others += 1) {
    const tend = r * (others + 1) - c
    const freeRide = r * others - q * fine
    const br = bestResponse(freeRide, tend) // first = freeRide, second = tend
    rows.push({ others, tend, freeRide, freeRideBest: br.first, tendBest: br.second })
  }
  return rows
}

/** Payoff of each player when all three tend. */
export function gardenAllTendPayoff(): number {
  return GARDEN.returnPerContribution * GARDEN.players - GARDEN.cost
}

/** Which action is a (weakly) dominant strategy at the current audit level. */
export function gardenDominant(params: GardenParams): 'free-ride' | 'tend' | 'indifferent' {
  const rows = gardenRows(params)
  const reference = rows[0]
  if (reference.freeRideBest && reference.tendBest) return 'indifferent'
  return reference.freeRideBest ? 'free-ride' : 'tend'
}

/* ────────────────────────────────────────────────────────────────
   6. سکوت در ایستگاه — war of attrition
   ──────────────────────────────────────────────────────────────── */

export interface AttritionParams {
  /** Cost each side pays for every month both stay. */
  c: number
  /** Prize for being the one who stayed when the other leaves first. */
  V: number
}

/**
 * Symmetric mixed equilibrium. Timing inside a month: both choose stay/exit;
 * if both stay, each pays c and the game moves to next month; if one stays and
 * the other exits, the stayer gets V; if both exit, nobody gets V. Exiting
 * yields 0, so staying must satisfy p·V − (1 − p)·c = 0 ⇒ p = c / (V + c).
 */
export function attritionExitProb({ c, V }: AttritionParams): number {
  const total = V + c
  return total > EPS ? c / total : 0
}

/**
 * Expected number of months played. The game continues to the next month only
 * when both stay, which happens with probability (1 − p)²; so the expected
 * number of months is 1 / (1 − (1 − p)²) = 1 / (p·(2 − p)).
 */
export function attritionMonths({ c, V }: AttritionParams): number {
  const p = attritionExitProb({ c, V })
  if (p <= EPS) return 0
  return 1 / (p * (2 - p))
}

/**
 * Expected total cost paid by both sides before the game ends (no deadline).
 * Both pay c in every month that both stay: 2c·(1 − p)² / (p·(2 − p)), which
 * simplifies to 2V² / (2V + c).
 */
export function attritionDissipation({ c, V }: AttritionParams): number {
  const p = attritionExitProb({ c, V })
  if (p <= EPS) return 0
  return (2 * c * (1 - p) * (1 - p)) / (p * (2 - p))
}

/**
 * Expected total dissipation when both follow the mixed strategy but a
 * pre-agreed review deadline ends the stand-off after `months` months. Months
 * where both stay cost 2c; the geometric sum is truncated at the deadline.
 */
export function attritionDeadlineDissipation(
  { c, V }: AttritionParams,
  months: number
): number {
  const p = attritionExitProb({ c, V })
  if (p <= EPS) return 0
  const stayBoth = (1 - p) * (1 - p)
  const D = Math.max(1, Math.round(months))
  return (2 * c * stayBoth * (1 - Math.pow(stayBoth, D))) / (1 - stayBoth)
}

/** Probability both sides are still staying when the deadline arrives. */
export function attritionDeadlineHit({ c, V }: AttritionParams, months: number): number {
  const p = attritionExitProb({ c, V })
  const D = Math.max(1, Math.round(months))
  return Math.pow((1 - p) * (1 - p), D)
}

/* ────────────────────────────────────────────────────────────────
   7. مهاجرت به ماه — Nash bargaining (cooperative solution)
   ──────────────────────────────────────────────────────────────── */

export interface BargainParams {
  /** Outside option of the first partner. */
  d1: number
  /** Outside option of the second partner. */
  d2: number
}

export interface BargainOutcome {
  x1: number
  x2: number
  surplus: number
  agreement: boolean
  /** Surplus each partner gains over their outside option: surplus / 2. */
  gainEach: number
  /** Product of the two gains (zero when there is no agreement). */
  nashProduct: number
}

/**
 * Nash bargaining solution for a pie of size 1: maximise (x1 − d1)(x2 − d2)
 * subject to x1 + x2 = 1. The split is ((1 + d1 − d2)/2, (1 + d2 − d1)/2).
 */
export function nashBargain({ d1, d2 }: BargainParams): BargainOutcome {
  const surplus = 1 - d1 - d2
  const x1 = (1 + d1 - d2) / 2
  const x2 = (1 + d2 - d1) / 2
  const agreement = surplus >= -EPS
  return {
    x1,
    x2,
    surplus,
    agreement,
    gainEach: surplus / 2,
    nashProduct: agreement ? Math.max(0, surplus / 2) ** 2 : 0
  }
}

/** Range of individually rational splits for the second partner: [d2, 1 − d1]. */
export function bargainRange({ d1, d2 }: BargainParams): { min: number; max: number } {
  return { min: d2, max: 1 - d1 }
}

/* ────────────────────────────────────────────────────────────────
   8. مهمان ناخوانده — volunteer's dilemma (n-player)
   ──────────────────────────────────────────────────────────────── */

export interface WatchParams {
  /** Number of villagers who could notice the stranger. */
  n: number
  /** Probability each villager notices the stranger. */
  p: number
  /** Personal cost of being the one who raises the alarm. */
  cost: number
  /** Value to the village of raising the alarm in time. */
  benefit: number
}

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value))

/**
 * Symmetric mixed-strategy equilibrium probability that a villager who
 * noticed the stranger raises the alarm. Each volunteer pays `cost` and the
 * village gets `benefit`; if nobody volunteers everyone gets 0. Indifference
 * gives (1 − q)^(n−1) = cost / benefit, so q = 1 − (cost / benefit)^(1/(n−1)).
 * When the cost matches or exceeds the benefit, nobody volunteers.
 */
export function watchVolunteerProb({ n, cost, benefit }: WatchParams): number {
  const players = Math.max(2, Math.round(n))
  if (benefit <= cost + EPS) return 0
  const ratio = clamp01(cost / benefit)
  return 1 - Math.pow(ratio, 1 / (players - 1))
}

/** Probability at least one villager actually raises the alarm. */
export function watchAlarmProb(params: WatchParams): number {
  const players = Math.max(2, Math.round(params.n))
  const q = watchVolunteerProb(params)
  const p = clamp01(params.p)
  return 1 - Math.pow(1 - p * q, players)
}

/** Probability nobody even notices the stranger: (1 − p)^n. */
export function watchUnseenProb({ n, p }: Pick<WatchParams, 'n' | 'p'>): number {
  const players = Math.max(2, Math.round(n))
  return Math.pow(1 - clamp01(p), players)
}

/** Expected number of people who notice and volunteer: n·p·q. */
export function watchExpectedVolunteers(params: WatchParams): number {
  const players = Math.max(2, Math.round(params.n))
  return players * clamp01(params.p) * watchVolunteerProb(params)
}

/** Expected net value to the village: benefit × P(alarm) − cost × E[volunteers]. */
export function watchSocialPayoff(params: WatchParams): number {
  return (
    params.benefit * watchAlarmProb(params) -
    params.cost * watchExpectedVolunteers(params)
  )
}

/* ────────────────────────────────────────────────────────────────
   9. کیسه طلا — ultimatum game
   ──────────────────────────────────────────────────────────────── */

export interface UltimatumParams {
  /** Share of the bag Max offers to the other person (0..1). */
  offer: number
  /** Minimum share the other person accepts before dignity kicks in (0..1). */
  threshold: number
}

export interface UltimatumOutcome {
  accepted: boolean
  proposer: number
  responder: number
  total: number
}

export function ultimatumAccepted({ offer, threshold }: UltimatumParams): boolean {
  return offer + EPS >= threshold
}

/** Payoffs of the split if accepted; both get 0 when the offer is rejected. */
export function ultimatumOutcome(params: UltimatumParams): UltimatumOutcome {
  const accepted = ultimatumAccepted(params)
  const offer = clamp01(params.offer)
  if (!accepted) return { accepted: false, proposer: 0, responder: 0, total: 0 }
  return { accepted: true, proposer: 1 - offer, responder: offer, total: 1 }
}

/** Cheapest offer Max can make that still clears the other side's threshold. */
export function ultimatumBestOffer(threshold: number): number {
  return clamp01(threshold)
}

/** Max's payoff at that cheapest accepted offer. */
export function ultimatumBestProposerShare(threshold: number): number {
  return 1 - ultimatumBestOffer(threshold)
}

export type RamaPlayer = 'max' | 'boy' | 'passerby'
export type LimoMove = 0 | 1 // Open, hide — indices in transparencyGame().
export type LimoPartner = 'responsive' | 'closed'

/** A scripted two-round comparison, not a Nash prediction. */
export function ramaLimoHands(delta: number, partner: LimoPartner) {
  const { payoffs } = transparencyGame()
  const play = (first: LimoMove, second: LimoMove) => {
    const replies: [LimoMove, LimoMove] = partner === 'responsive' ? [0, first] : [1, 1]
    const rounds = [first, second].map((move, i) => ({
      move,
      reply: replies[i],
      payoff: payoffs[move][replies[i]]
    }))
    const [now, later] = rounds
    const payoff: Payoffs = [now.payoff[0] + delta * later.payoff[0], now.payoff[1] + delta * later.payoff[1]]
    return { rounds, payoff }
  }

  // Hiding always pays Max more in the final round. Compare both opening moves.
  const bait = play(0, 1)
  const takeNow = play(1, 1)
  const baits = bait.payoff[0] > takeNow.payoff[0] + EPS
  const reciprocate: LimoMove = partner === 'responsive' ? 0 : 1

  return {
    max: baits ? bait : takeNow,
    maxAlternative: baits ? takeNow : bait,
    boy: play(reciprocate, reciprocate),
    passerby: play(0, 0)
  }
}

/** Gold divides the resource; an even split stands in for a reciprocal exchange. */
export function ramaGoldbagHands(threshold: number) {
  const split = (offer: number) => ({ offer, ...ultimatumOutcome({ offer, threshold }) })
  return {
    max: split(ultimatumBestOffer(threshold)),
    boy: split(0.5),
    passerby: split(1)
  }
}

/* ────────────────────────────────────────────────────────────────
   Scenario index — shared by the charter lab and the playbook card
   ──────────────────────────────────────────────────────────────── */

export type CharterGameId =
  | 'limo'
  | 'lunar-farm'
  | 'ladder'
  | 'nameplate'
  | 'mycelium'
  | 'entourage'
  | 'bargain'
  | 'stranger'
  | 'goldbag'

export interface CharterGameMeta {
  id: CharterGameId
  /** Short index shown on the tab and the card, e.g. «۰۱». */
  index: string
  kicker: string
  title: string
  /** The game-theory family, in plain Persian. */
  family: string
  principle: { num: string; title: string; href: string }
  image: { src: string; alt: string }
  /** Recognisable players shown as small avatars next to the scenario. */
  cast?: { name: string; role?: string; avatar: string; alt: string }[]
}

export const charterGames: CharterGameMeta[] = [
  {
    id: 'limo',
    index: '۰۱',
    kicker: 'دوراهی زندانی · تکرارشونده',
    title: 'ماه بعد هم می‌بینمت',
    family: 'دوراهی زندانی',
    principle: { num: '۲', title: 'شفافیت رادیکال', href: '#communication' },
    image: {
      src: '/rama/charter-limo.jpg',
      alt: 'داخل لیموزین مشکی؛ مکس، گربهٔ نارنجی با کت‌وشلوار مشکی و پاپیون و قلادهٔ طلایی Max؛ رهگذر با چفیهٔ شطرنجی، عینک آفتابی و پیراهن زیتونی کنار او نشسته و دستش روی شانهٔ مکس است؛ پسر با موهای پرپشت و پیراهن روشن روبه‌روی آن‌ها پشت میز گرد کارت‌بازی، هر سه با کارت‌هایی در دست. روی میز دو دسته کارت، چند سکهٔ طلا و دو ژتون گرد دیده می‌شود و در تمام قاب فقط یک گربه هست.'
    },
    cast: [
      {
        name: 'مکس',
        avatar: '/rama/cast-max.jpg',
        alt: 'چهرهٔ مکس، گربهٔ نارنجی با کت‌وشلوار و قلادهٔ طلایی Max'
      },
      {
        name: 'رهگذر',
        role: 'خودم',
        avatar: '/rama/cast-passerby.jpg',
        alt: 'چهرهٔ رهگذر با عینک آفتابی و چفیهٔ شطرنجی'
      },
      {
        name: 'پسر',
        role: 'خودم در کودکی',
        avatar: '/images/top-boy.png',
        alt: 'عکس کودکی پسر با موهای پرپشت و لبخند'
      }
    ]
  },
  {
    id: 'lunar-farm',
    index: '۰۲',
    kicker: 'شکار گوزن · هماهنگی',
    title: 'گنبدِ مشترک روی ماه',
    family: 'شکار گوزن',
    principle: { num: '۳', title: 'معماری تصمیم‌گیری', href: '#communication' },
    image: {
      src: '/rama/lunar-life.jpg',
      alt: 'آدم‌ها و ربات‌ها روی ماه نشسته‌اند و دست تکان می‌دهند؛ زمین در آسمان پیداست و مستعمرهٔ مریخ با گنبدهای شیشه‌ای و باغ‌های سبز آن‌طرف‌تر دیده می‌شود.'
    }
  },
  {
    id: 'ladder',
    index: '۰۳',
    kicker: 'جوجه · شاهین–کبوتر',
    title: 'شبِ خیابان شلوغ',
    family: 'جوجه (تشدید)',
    principle: { num: '۵', title: 'نردبان تشدید', href: '#conflict' },
    image: {
      src: '/rama/rich-cats-street.jpg',
      alt: 'خیابان شلوغ و پرنور شبی با درخت‌های نخل؛ لیموزین مشکی دم در ایستاده و گربه‌های پولدار با کت‌وشلوار مشکی از آن پیاده می‌شوند.'
    }
  },
  {
    id: 'nameplate',
    index: '۰۴',
    kicker: 'علامت‌دهی پرهزینه · غربالگری',
    title: 'پلاکِ طلاییِ Max',
    family: 'علامت‌دهی',
    principle: { num: '۱۱', title: 'دایرهٔ اجتماعی', href: '#social' },
    image: {
      src: '/rama/max-boss-cat.jpg',
      alt: 'مکس، گربهٔ نارنجی با کت‌وشلوار مشکی و پاپیون و پلاک طلایی Max روی قلاده؛ گربه‌های دیگر با کت‌وشلوار مشکی پشت سرش تعظیم می‌کنند.'
    }
  },
  {
    id: 'mycelium',
    index: '۰۵',
    kicker: 'کالای عمومی · سه‌نفره',
    title: 'باغچهٔ زیرِ خاک',
    family: 'کالای عمومی',
    principle: { num: '۹', title: 'اقتصاد رابطه', href: '#identity' },
    image: {
      src: '/rama/mycelium-neural.jpg',
      alt: 'جنگلی از قارچ‌های نورانی با کلاهک‌های رنگین‌کمانی؛ رشته‌های میسلیومی زیر خاک مثل شبکهٔ نورون‌ها می‌درخشند.'
    }
  },
  {
    id: 'entourage',
    index: '۰۶',
    kicker: 'جنگ فرسایشی · خروج',
    title: 'انتظار روی فرش قرمز',
    family: 'جنگ فرسایشی',
    principle: { num: '۱۶', title: 'شفافیت خروج', href: '#resilience' },
    image: {
      src: '/rama/rich-cats-entourage.jpg',
      alt: 'گروهی از گربه‌های پولدار با کت‌وشلوار مشکی روی فرش قرمز کنار لیموزین مشکی؛ عکاس‌ها از گوشه‌وکنار عکس می‌گیرند.'
    }
  },
  {
    id: 'bargain',
    index: '۰۷',
    kicker: 'چانه‌زنی نش · همکارانه',
    title: 'تقسیم گنبدهای ماه',
    family: 'چانه‌زنی نش',
    principle: { num: '۰', title: 'انتخاب آگاهانه', href: '#foundation' },
    image: {
      src: '/rama/rich-cats-limousine.jpg',
      alt: 'سه گربهٔ پولدار با کت‌وشلوار مشکی و عینک آفتابی داخل لیموزین؛ یکی جام شامپاین را بالا گرفته، یکی به ساعت مچی طلایی نگاه می‌کند و سومی لمیده روی صندلی چرمی است؛ بطری شامپاین در سطل یخ و نور نئون شهر از پنجره پیداست.'
    }
  },
  {
    id: 'stranger',
    index: '۰۸',
    kicker: 'معضل داوطلب · هشدار زودهنگام',
    title: 'کسی متوجه نمی‌شود',
    family: 'معضل داوطلب',
    principle: { num: '۶', title: 'سیگنال‌های هشدار زودهنگام', href: '#conflict' },
    image: {
      src: '/rama/passerby-village.jpg',
      alt: 'رهگذر با چفیهٔ شطرنجی، عینک آفتابی و پیراهن زیتونی کنار گربه‌ای سیاه با کلاه و کراوات قرمز روی تپه‌ای مشرف به دهکده نشسته؛ دهکده با خانه‌های کاشی‌سرخ، چادرهای رنگارنگ، قلعه‌ای بر تپه و رودخانه‌ای در دوردست زیر نور غروب پیداست.'
    },
    cast: [
      {
        name: 'رهگذر',
        role: 'خودم',
        avatar: '/rama/cast-passerby.jpg',
        alt: 'چهرهٔ رهگذر با عینک آفتابی و چفیهٔ شطرنجی'
      }
    ]
  },
  {
    id: 'goldbag',
    index: '۰۹',
    kicker: 'اولتیماتوم · کرامت و سهم',
    title: 'کیسهٔ طلا',
    family: 'اولتیماتوم',
    principle: { num: '۸', title: 'اصل کرامت', href: '#identity' },
    image: {
      src: '/rama/cast-max.jpg',
      alt: 'چهرهٔ مکس، گربهٔ نارنجی با کت‌وشلوار مشکی، پاپیون و قلادهٔ طلایی Max'
    },
    cast: [
      {
        name: 'مکس',
        avatar: '/rama/cast-max.jpg',
        alt: 'چهرهٔ مکس، گربهٔ نارنجی با کت‌وشلوار و قلادهٔ طلایی Max'
      }
    ]
  }
]
