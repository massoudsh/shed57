'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  analyze2x2,
  attritionDeadlineDissipation,
  attritionDeadlineHit,
  attritionDissipation,
  attritionExitProb,
  attritionMonths,
  bargainRange,
  charterGames,
  faNum,
  faPercent,
  farmGame,
  farmInvestExpected,
  farmSafeExpected,
  farmThreshold,
  gardenAllTendPayoff,
  gardenDominant,
  gardenFreeRideGain,
  gardenRows,
  gardenThresholdQ,
  ladderExpected,
  ladderGame,
  ladderMixing,
  nashBargain,
  pdCoopUntilLast,
  pdCooperateForever,
  pdDefectOnce,
  pdFiniteTotal,
  pdGrimSustained,
  pdThreshold,
  ramaGoldbagHands,
  ramaLimoHands,
  signalPayoff,
  signalPosterior,
  signalRegime,
  signalSigners,
  transparencyGame,
  ultimatumBestOffer,
  ultimatumBestProposerShare,
  ultimatumOutcome,
  watchAlarmProb,
  watchExpectedVolunteers,
  watchSocialPayoff,
  watchUnseenProb,
  watchVolunteerProb
} from '@/lib/charter-games'
import { faDigits } from '@/lib/persian'
import type {
  Analysis2x2,
  CharterGameMeta,
  LimoPartner,
  Matrix2x2,
  RamaPlayer
} from '@/lib/charter-games'

type Tone = 'good' | 'warn' | 'bad' | 'neutral'

const EPS = 1e-9

type TablePhase = 'lobby' | 'playing' | 'result'

interface GameShowcase {
  suit: string
  blurb: string
  resultTitle: string
  result: string
  lever: string
}

const gameShowcases: Record<string, GameShowcase> = {
  limo: {
    suit: '♠',
    blurb: 'سه شخصیت، یک لیموزین شیشه‌دودی؛ چه کسی دفترش را باز می‌کند و چرا؟',
    resultTitle: 'تکرار، پنهان‌کاری را گران می‌کند',
    result:
      'به‌جای تکیه بر نیت خوب، تکرارِ باورپذیر بسازید: افق نامعلوم، سابقهٔ قابل‌مشاهده و واکنشِ پیش‌اعلام‌شده. هر چه رابطه کوتاه‌تر و قابل‌قطع‌تر باشد، پنهان‌کاری سود بیشتری دارد. شفافیت رادیکال وقتی پایدار است که شفاف نبودن، در دورهای بعد هزینهٔ واقعی داشته باشد.',
    lever: 'افق تکرار و ضریب تخفیف (δ)'
  },
  'lunar-farm': {
    suit: '♦',
    blurb: 'روی ماه، دو گنبد فقط وقتی ساخته می‌شوند که هر دو طرف مطمئن باشند دیگری می‌آید.',
    resultTitle: 'تعهد، آستانهٔ اعتماد را پایین می‌آورد',
    result:
      'آستانهٔ اعتماد را پایین بیاورید و تعهد را عمومی کنید: سرمایه‌گذاری مرحله‌ای، شرط توقف روشن و سابقهٔ مشترک. در شکار گوزن، انتظارِ «او قطعاً می‌آید» بخشی از نتیجه است؛ پس آن را با اطلاع و تعهد بسازید، نه با حدس.',
    lever: 'باور به سرمایه‌گذاری طرف مقابل'
  },
  ladder: {
    suit: '♣',
    blurb: 'شب خیابان شلوغ است؛ یا عقب می‌کشی و آبرو می‌دهی، یا هر دو می‌سوزید.',
    resultTitle: 'عقب‌نشینی باید ارزان و شرافتمندانه باشد',
    result:
      'عقب‌نشینی را ارزان و شرافتمندانه کنید، نه تحقیرآمیز؛ و هزینهٔ تصادف را جدی بگیرید. اگر جریمهٔ عقب‌کشیدن (f) از هزینهٔ تصادف (c) بزرگ‌تر شود، بازی به سمت تشدید همیشگی می‌رود. پیش از جلسهٔ داغ، شرط توقف و میانجی را روی کاغذ بیاورید.',
    lever: 'هزینهٔ تصادف (c) و جریمهٔ عقب‌نشینی (f)'
  },
  nameplate: {
    suit: '♥',
    blurb: 'پلاک طلایی مکس فقط وقتی معنا دارد که به دست آوردنش برای دیگران گران باشد.',
    resultTitle: 'نشانه‌ای که رایگان است، خبری ندارد',
    result:
      'سیگنال را ارزان برای متعهد و گران برای مردد نگه دارید. اگر پلاک را به همه بدهید یا هزینه‌اش را برای مردد پایین بیاورید، بازی به حالت «شلوغ» می‌رود و اعتبار پلاک صفر می‌شود. هر نشانه‌ای که قرار است خبر بیاورد، باید چیزی را برای صاحبش گران تمام کند.',
    lever: 'هزینهٔ افتراقی سیگنال'
  },
  mycelium: {
    suit: '♣',
    blurb: 'باغچه‌ای زیر خاک که سه شریک باید نگهش دارند؛ مگر کسی ترجیح بدهد مجانی سوار شود.',
    resultTitle: 'بازرسی نمایشی، سواری مجانی را نمی‌بندد',
    result:
      'اقتصاد رابطه فقط مهربانی نیست: باید بازرسیِ باورپذیر و هزینهٔ واقعیِ تخلف داشته باشد. رابطه‌ای که فقط به نیت خوب تکیه کند، در تعادل به سواری مجانی می‌افتد. q و F را با هم تنظیم کنید — بازرسی نمایشی یا جریمهٔ نمادین بازی را عوض نمی‌کند.',
    lever: 'احتمال بازرسی (q) و جریمه (F)'
  },
  entourage: {
    suit: '♦',
    blurb: 'روی فرش قرمز، هر کس منتظر است دیگری اول بلند شود؛ اما انتظار بی‌سقف گران است.',
    resultTitle: 'خروج شفاف، شکست نیست',
    result:
      'مهلت بازبینی را قبل از شروع ماجرا بنویسید و همان‌جا بگویید اگر تا آن روز تمام نشد، چه اتفاقی می‌افتد. خروج، شکست نیست؛ ادامهٔ بی‌سقف است که فرسایشی است. تاریخ خروج و معیارش را شفاف کنید تا رفتن، تصمیمِ از پیش‌گرفته‌شده باشد نه شکستِ ناگهانی.',
    lever: 'مهلت خروج و هزینهٔ فرسایش'
  },
  bargain: {
    suit: '♠',
    blurb: 'دو گربه، یک لیموزین و یک کیک؛ سهم واقعی را گزینهٔ بیرونی تعیین می‌کند.',
    resultTitle: 'گزینهٔ بیرونی، سهم را تعیین می‌کند',
    result:
      'قبل از مذاکره، گزینهٔ بیرونی هر دو طرف را روی کاغذ بیاورید. سهم نش هر کس برابر است با نصف کیک به‌علاوهٔ نصف اختلاف دو گزینهٔ بیرونی — یعنی هرچه گزینهٔ بیرونی‌ات بهتر باشد، سهمت بیشتر است. اگر می‌خواهی سهم بهتری بگیری، گزینهٔ بیرونی‌ات را قوی‌تر کن، نه صدایت را بلندتر.',
    lever: 'گزینهٔ بیرونی هر دو طرف'
  },
  stranger: {
    suit: '♥',
    blurb: 'همه می‌بینند، اما هیچ‌کس مسئول نیست؛ هشدار زودهنگام به یک نفر مشخص نیاز دارد.',
    resultTitle: 'مسئولیتِ مبهم، سکوت می‌سازد',
    result:
      'هشدار را به «همه» نسپارید؛ به یک نفر مشخص با کانال روشن و کم‌هزینه بسپارید تا گفتنش گران نباشد. هرچه تعداد ناظران بیشتر و مسئولیت مبهم‌تر شود، احتمال اینکه کسی حرف بزند کمتر می‌شود. نشانه‌های زودهنگام را عمومی کنید تا «توهم پیرزن» به هزینهٔ شخصی یک نفر تبدیل نشود.',
    lever: 'تعداد ناظران و وضوح مسئولیت'
  },
  goldbag: {
    suit: '♦',
    blurb: 'یک کیسه، سه پیشنهاد؛ کمترین سهمِ قابل‌قبول، تقسیم برابر یا تمام طلا؟',
    resultTitle: 'کف کرامت، سقف سود است',
    result:
      'پیشنهاد فقط وقتی پذیرفته می‌شود که به کف کرامت طرف مقابل برسد، نه فقط وقتی از صفر بیشتر باشد. کسی که کیف طلا را دارد به‌ظاهر قدرت را در دست دارد، اما کف پذیرشِ طرف مقابل سقف سود او را تعیین می‌کند. پیش از آزمودن آدم‌ها با کیسهٔ طلا، بدانید که رد شدن پیشنهاد برای شما هم صفر می‌سازد.',
    lever: 'کف پذیرش طرف مقابل'
  }
}

const fallbackShowcase: GameShowcase = {
  suit: '♠',
  blurb: 'یک تصمیم واقعی شرکا، روی میز نظریهٔ بازی.',
  resultTitle: 'ساختار بازی را ببین',
  result: 'قاعده‌ای که بازی را عوض می‌کند، از نیت آدم‌ها مهم‌تر است.',
  lever: 'قاعدهٔ بازی'
}

/* ── Small building blocks ─────────────────────────────────────── */

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  hint,
  onChange
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  hint?: string
  onChange: (value: number) => void
}) {
  return (
    <div className="gt-slider">
      <div className="gt-slider__head">
        <label htmlFor={id} className="gt-slider__label">
          {label}
        </label>
        <output htmlFor={id} className="gt-slider__value">
          {display}
        </output>
      </div>
      <input
        id={id}
        className="gt-slider__input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      {hint ? <p className="gt-slider__hint">{hint}</p> : null}
    </div>
  )
}

function Stat({
  label,
  value,
  note,
  tone
}: {
  label: string
  value: string
  note?: string
  tone?: Tone
}) {
  return (
    <div className="gt-stat" data-tone={tone}>
      <span className="gt-stat__label">{label}</span>
      <strong className="gt-stat__value">{value}</strong>
      {note ? <span className="gt-stat__note">{note}</span> : null}
    </div>
  )
}

function ThresholdMeter({
  value,
  max,
  threshold,
  valueLabel,
  thresholdLabel,
  tone
}: {
  value: number
  max: number
  threshold: number
  valueLabel: string
  thresholdLabel: string
  tone?: Tone
}) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  const mark = max > 0 ? Math.max(0, Math.min(1, threshold / max)) : 0
  return (
    <div className="gt-meter" data-tone={tone}>
      <div className="gt-meter__head">
        <span>{valueLabel}</span>
        <span>{thresholdLabel}</span>
      </div>
      <div
        className="gt-meter__track"
        dir="ltr"
        role="img"
        aria-label={`${valueLabel}؛ ${thresholdLabel}`}
      >
        <span className="gt-meter__fill" style={{ width: `${ratio * 100}%` }} />
        <span className="gt-meter__mark" style={{ left: `${mark * 100}%` }} />
      </div>
    </div>
  )
}

function BarRow({
  label,
  value,
  max,
  display,
  tone
}: {
  label: string
  value: number
  max: number
  display: string
  tone?: Tone
}) {
  const width = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  return (
    <div className="gt-bar" data-tone={tone}>
      <div className="gt-bar__head">
        <span className="gt-bar__label">{label}</span>
        <span className="gt-bar__value">{display}</span>
      </div>
      <div className="gt-bar__track" dir="ltr" aria-hidden="true">
        <span className="gt-bar__fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}

function Verdict({
  tone = 'neutral',
  title,
  children
}: {
  tone?: Tone
  title: string
  children: ReactNode
}) {
  return (
    <div className="gt-verdict" data-tone={tone}>
      <strong className="gt-verdict__title">{title}</strong>
      <div className="gt-verdict__body">{children}</div>
    </div>
  )
}

function Rule({ children }: { children: ReactNode }) {
  return (
    <p className="gt-rule">
      <span className="gt-rule__label">قاعده‌ای که بازی را عوض می‌کند</span>
      <span className="gt-rule__body">{children}</span>
    </p>
  )
}

function PrincipleLink({ principle }: { principle: CharterGameMeta['principle'] }) {
  return (
    <a className="gt-principle" href={principle.href}>
      <span className="gt-principle__kicker">اصل مرام‌نامه</span>
      <span className="gt-principle__text">
        اصل {principle.num} · {principle.title}
      </span>
    </a>
  )
}

function ScenarioHead({
  meta,
  players,
  children
}: {
  meta: CharterGameMeta
  players: string
  children: ReactNode
}) {
  return (
    <header className="gt-scene__head">
      <figure className="gt-scene__media">
        <img src={meta.image.src} alt={meta.image.alt} loading="lazy" decoding="async" />
      </figure>
      <div className="gt-scene__intro">
        <span className="gt-scene__kicker">{meta.kicker}</span>
        <h3 className="gt-scene__title">{meta.title}</h3>
        <div className="gt-scene__story">{children}</div>
        <p className="gt-scene__players">
          <span className="gt-scene__players-label">بازیکنان:</span> {players}
        </p>
        {meta.cast && meta.cast.length > 0 ? (
          <ul className="gt-cast" aria-label="چهره‌های این بازی">
            {meta.cast.map((person) => (
              <li key={person.name} className="gt-cast__item">
                <img
                  className="gt-cast__avatar"
                  src={person.avatar}
                  alt={person.alt}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gt-cast__text">
                  <strong className="gt-cast__name">{person.name}</strong>
                  {person.role ? <span className="gt-cast__role">{person.role}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="gt-scene__foot">
          <span className="gt-scene__family">خانوادهٔ بازی: {meta.family}</span>
          <PrincipleLink principle={meta.principle} />
        </div>
      </div>
    </header>
  )
}

function MatrixBoard({
  game,
  analysis,
  caption,
  children
}: {
  game: Matrix2x2
  analysis: Analysis2x2
  caption: string
  children?: ReactNode
}) {
  const { pure, mixed } = analysis
  const rowDom =
    analysis.rowStrictDominant !== null
      ? `«${game.rows[analysis.rowStrictDominant]}» برای بازیکن ردیف اکیداً غالب است.`
      : analysis.rowWeaklyDominant !== null
        ? `«${game.rows[analysis.rowWeaklyDominant]}» برای بازیکن ردیف ضعیفاً غالب است.`
        : null
  const colDom =
    analysis.colStrictDominant !== null
      ? `«${game.cols[analysis.colStrictDominant]}» برای بازیکن ستون اکیداً غالب است.`
      : analysis.colWeaklyDominant !== null
        ? `«${game.cols[analysis.colWeaklyDominant]}» برای بازیکن ستون ضعیفاً غالب است.`
        : null
  const sameMixedPayoff = mixed
    ? Math.abs(mixed.rowPayoff - mixed.colPayoff) < 1e-9
    : false

  return (
    <div className="gt-board">
      <div className="gt-tablewrap">
        <table className="gt-matrix">
          <caption className="gt-matrix__caption">
            <span>{caption}</span>
            <span className="gt-matrix__hint">
              عدد اول سود بازیکن ردیف، عدد دوم سود بازیکن ستون
            </span>
          </caption>
          <thead>
            <tr>
              <th scope="col" className="gt-matrix__corner">
                <span className="sr-only">بازیکن ردیف در برابر بازیکن ستون</span>
              </th>
              {game.cols.map((col) => (
                <th scope="col" key={col}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {game.rows.map((rowLabel, rowIndex) => (
              <tr key={rowLabel}>
                <th scope="row">{rowLabel}</th>
                {[0, 1].map((colIndex) => {
                  const mark = analysis.marks[rowIndex][colIndex]
                  const [rowPayoff, colPayoff] = game.payoffs[rowIndex][colIndex]
                  return (
                    <td
                      key={colIndex}
                      className="gt-matrix__cell"
                      data-nash={mark.nash ? 'true' : undefined}
                    >
                      <span className="sr-only">ردیف: </span>
                      <span
                        className="gt-pay"
                        data-best={mark.rowBest ? 'true' : undefined}
                      >
                        {faNum(rowPayoff, 1)}
                      </span>
                      <span className="gt-pay__sep" aria-hidden="true">
                        /
                      </span>
                      <span className="sr-only">، ستون: </span>
                      <span
                        className="gt-pay"
                        data-best={mark.colBest ? 'true' : undefined}
                      >
                        {faNum(colPayoff, 1)}
                      </span>
                      {mark.nash ? <span className="gt-pay__badge">تعادل</span> : null}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="gt-equilibria">
        <h4 className="gt-equilibria__title">تعادل‌ها</h4>
        <div className="gt-equilibria__rows">
          <p>
            <span className="gt-equilibria__tag">تعادل خالص</span>
            <span>
              {pure.length > 0
                ? pure
                    .map(
                      ({ row, col }) => `(«${game.rows[row]}» ، «${game.cols[col]}»)`
                    )
                    .join(' ، ')
                : 'ندارد'}
            </span>
          </p>
          {mixed ? (
            <p>
              <span className="gt-equilibria__tag">تعادل آمیخته</span>
              <span>
                بازیکن ردیف «{game.rows[0]}» را با احتمال {faPercent(mixed.p, 1)} و بازیکن
                ستون «{game.cols[0]}» را با احتمال {faPercent(mixed.q, 1)} انتخاب می‌کند.
                {sameMixedPayoff
                  ? ` سود مورد انتظار هر کدام: ${faNum(mixed.rowPayoff)}.`
                  : ` سود مورد انتظار: ردیف ${faNum(mixed.rowPayoff)}، ستون ${faNum(mixed.colPayoff)}.`}
              </span>
            </p>
          ) : null}
        </div>
        {rowDom || colDom ? (
          <p className="gt-equilibria__dom">{[rowDom, colDom].filter(Boolean).join(' ')}</p>
        ) : null}
        {children}
      </div>
    </div>
  )
}

/* ── 1. لیموزین — دوراهی زندانی تکرارشونده ───────────────────── */

const ramaCast = {
  max: { name: 'مکس', goal: 'بیشترین جایزه برای خودش', image: '/rama/cast-max.jpg' },
  boy: { name: 'پسر برتر', goal: 'تبادل دوطرفهٔ نِرد', image: '/rama/chess-boy.jpg' },
  passerby: { name: 'رهگذر', goal: 'بیشترین نفع برای طرف مقابل', image: '/rama/cast-passerby.jpg' }
} satisfies Record<RamaPlayer, { name: string; goal: string; image: string }>
const ramaPlayers = ['max', 'boy', 'passerby'] as const

type CastTable =
  | { kind: 'limo'; delta: number; partner: LimoPartner; onPartnerChange?: (partner: LimoPartner) => void }
  | { kind: 'goldbag'; threshold: number }

function RamaComparison(table: CastTable) {
  const limo = table.kind === 'limo' ? ramaLimoHands(table.delta, table.partner) : null
  const gold = table.kind === 'goldbag' ? ramaGoldbagHands(table.threshold) : null
  const responsive = table.kind === 'limo' && table.partner === 'responsive'
  const moveLabel = ['باز', 'پنهان']

  return (
    <section className="gt-rama" aria-label="مقایسهٔ بازی شخصیت‌های راما">
      <h4>یک میز، سه جور بازی</h4>
      {table.kind === 'limo' ? (
        <>
          <p>سه دست جدا با یک نوع هم‌بازی. در هر دور اول حرکت و امتیاز شخصیت می‌آید، بعد هم‌بازی. امتیاز نهایی هر نفر: امتیاز دور اول + δ × امتیاز دور دوم (δ = {faNum(table.delta)}). این اجرای دو‌دوره‌ایِ داستانی، تعادل نش نیست.</p>
          {table.onPartnerChange && (
            <label className="gt-rama__control">
              رفتار هم‌بازی
              <select value={table.partner} onChange={(event) => table.onPartnerChange?.(event.target.value === 'closed' ? 'closed' : 'responsive')}>
                <option value="responsive">اول باز می‌کند؛ بعد حرکت قبلی تو را تکرار می‌کند</option>
                <option value="closed">در هر دو دور پنهان می‌کند</option>
              </select>
            </label>
          )}
          <p>{responsive ? 'هم‌بازی اول دفترش را باز می‌کند؛ در دور دوم همان کاری را می‌کند که شخصیت در دور اول کرد.' : 'هم‌بازی در هر دو دور دفترش را بسته نگه می‌دارد.'}</p>
        </>
      ) : (
        <p>هر شخصیت جداگانه با همان کف پذیرش ({faPercent(table.threshold)}) پیشنهاد می‌دهد. در این میزِ پولی، تقسیم برابر نمایندهٔ تبادل دوطرفه است.</p>
      )}
      <div className="gt-rama__grid">
        {ramaPlayers.map((id) => {
          const cast = ramaCast[id]
          const hand = limo?.[id]
          const split = gold?.[id]
          return (
            <article key={id} className="gt-rama__seat" data-player={id}>
              <header>
                <img src={cast.image} alt="" width={44} height={44} loading="lazy" />
                <div><h5>{cast.name}</h5><p>{cast.goal}</p></div>
              </header>
              {hand && limo && (
                <>
                  <ol className="gt-rama__rounds">
                    {hand.rounds.map(({ move, reply, payoff }, index) => (
                      <li key={index}>
                        <span>دور {faNum(index + 1, 0)}</span>
                        <strong>{moveLabel[move]} / {moveLabel[reply]}</strong>
                        <span>{faNum(payoff[0], 0)} / {faNum(payoff[1], 0)}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="gt-rama__score">
                    <span>خودش <strong>{faNum(hand.payoff[0])}</strong></span>
                    <span>هم‌بازی <strong>{faNum(hand.payoff[1])}</strong></span>
                  </div>
                  <p>{id === 'max'
                    ? `${hand.rounds[0].move === 0
                      ? 'دور اول کمتر می‌برد تا هم‌بازی دور بعد هم باز بماند؛ آن‌وقت خودش پنهان می‌کند.'
                      : 'از همان دور اول پنهان می‌کند؛ باز کردن، جایزهٔ بیشتری برایش نمی‌سازد.'} اگر دور اول برعکس بازی می‌کرد، سودش ${faNum(limo.maxAlternative.payoff[0])} می‌شد.`
                    : id === 'boy'
                      ? responsive ? 'دفترش را باز می‌کند تا هر دو چیزی برای گفتن و شنیدن داشته باشند.' : 'وقتی چیزی از آن طرف ردوبدل نمی‌شود، دفترش را یک‌طرفه باز نمی‌کند.'
                      : 'دفترش را باز می‌گذارد تا هم‌بازی هم نفع ببرد، حتی اگر خودش چیزی نگیرد.'}</p>
                </>
              )}
              {split && (
                <>
                  <p>پیشنهاد به طرف مقابل: <strong>{faPercent(split.offer)}</strong> · {split.accepted ? 'پذیرفته شد' : 'رد شد'}</p>
                  <div className="gt-rama__score">
                    <span>خودش <strong>{faPercent(split.proposer)}</strong></span>
                    <span>طرف مقابل <strong>{faPercent(split.responder)}</strong></span>
                  </div>
                  <p>{id === 'max'
                    ? 'فقط به اندازه‌ای می‌دهد که طرف مقابل رد نکند؛ باقی کیسه برای خودش می‌ماند.'
                    : id === 'boy'
                      ? 'تقسیم برابر پیشنهاد می‌دهد؛ اگر طرف مقابل نپذیرد، این دست به مبادله نمی‌رسد.'
                      : 'تمام کیسه را به طرف مقابل می‌دهد؛ سهم خودش را شرط نمی‌کند.'}</p>
                </>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

type LimoSettings = { delta: number; setDelta: (delta: number) => void; partner: LimoPartner; setPartner: (partner: LimoPartner) => void }

function LimoScenario({ meta, delta, setDelta, partner, setPartner }: { meta: CharterGameMeta } & LimoSettings) {
  const [rounds, setRounds] = useState(6)

  const game = transparencyGame()
  const analysis = analyze2x2(game)
  const threshold = pdThreshold()
  const sustained = pdGrimSustained(delta)
  const coopForever = pdCooperateForever(delta)
  const defectOnce = pdDefectOnce(delta)
  const finite = pdFiniteTotal(rounds)
  const coopUntilLast = pdCoopUntilLast(rounds)
  const onEdge = Math.abs(delta - threshold) < 1e-7

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="دو شریک (متقارن): باز کردن یا پنهان کردن">
        <p>
          در لیموزین شیشه‌دودی، دو شریک هر ماه دور هم جمع می‌شوند و هر کدام می‌تواند دفترش را
          باز کند یا پشت شیشهٔ دودی پنهانش کند. اگر هر دو باز کنند، اعتماد و سرعت تصمیم سود
          می‌دهد؛ اگر یکی پنهان کند و دیگری باز باشد، پنهان‌کار سود می‌برد. اگر هر دو پنهان
          کنند، سود مشترکشان از همهٔ حالت‌ها کمتر می‌شود.
        </p>
        <p>
          نکته این است که بازی تکرار می‌شود. هر ماه یک دور تازه است و سابقهٔ ماه‌های قبل دیده
          می‌شود؛ همین تکرار است که می‌تواند پنهان‌کاری را از یک انتخاب بی‌دردسر به یک قمار
          پرهزینه تبدیل کند.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="limo-delta"
            label="ضریب تخفیف (δ)"
            value={delta}
            min={0}
            max={0.95}
            step={0.01}
            display={faNum(delta)}
            hint="چقدر برایت مهم است که ماه بعد هم همین رابطه ادامه داشته باشد؟"
            onChange={setDelta}
          />
          <ThresholdMeter
            value={delta}
            max={1}
            threshold={threshold}
            valueLabel={`δ فعلی: ${faNum(delta)}`}
            thresholdLabel={`آستانهٔ پایداری: ${faNum(threshold)}`}
            tone={sustained ? 'good' : 'warn'}
          />
          <Verdict
            tone={sustained ? 'good' : 'warn'}
            title={sustained ? 'همکاری می‌تواند پایدار بماند' : 'دام پنهان‌کاری بسته است'}
          >
            {sustained
              ? `راهبرد تلافی‌جویی پیش‌اعلام‌شده (هر بار پنهان‌کاری، چشم‌به‌چشم پنهان‌کاری) سود همکاری را حفظ می‌کند. سود همکاری همیشگی ${faNum(coopForever)} است و سود خیانت یک‌باره ${faNum(defectOnce)}.${onEdge ? ' درست روی مرز: همکاری و خیانت بی‌تفاوت‌اند.' : ''}`
              : 'وسوسهٔ پنهان‌شدن یک‌باره از حاصل همکاری ادامه‌دار بیشتر است؛ پنهان‌کاری غالب می‌شود و تلافی‌جویی همکاری را نجات نمی‌دهد.'}
          </Verdict>
          <div className="gt-divider" />
          <h4 className="gt-block__title">افق متناهی</h4>
          <Slider
            id="limo-rounds"
            label="تعداد دورها (N)"
            value={rounds}
            min={2}
            max={20}
            step={1}
            display={faNum(rounds, 0)}
            hint="بازی‌ای که دور آخرِ معلوم دارد."
            onChange={setRounds}
          />
          <Verdict tone="warn" title="عقب‌گرد استقرایی">
            وقتی دور آخر معلوم باشد، در همان دور پنهان‌کاری غالب است؛ چون هر دو این را
            می‌دانند، دور قبل هم پنهان‌کاری می‌شود و همین‌طور تا دور اول. تعادل در هر دور
            (پنهان، پنهان) است.
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="سود همکاری همیشگی"
              value={faNum(coopForever)}
              tone={sustained ? 'good' : undefined}
            />
            <Stat
              label="سود خیانت یک‌باره و بعد تلافی"
              value={faNum(defectOnce)}
              tone={sustained ? undefined : 'warn'}
            />
            <Stat
              label="سود تعادل یک‌دوره‌ای"
              value={faNum(game.payoffs[1][1][0])}
              note="پنهان در برابر پنهان"
            />
          </div>

          <div className="gt-stats gt-stats--compact">
            <Stat
              label="همه در هر دور پنهان کنند"
              value={faNum(finite.defect, 0)}
              note={`${faNum(rounds, 0)} دور × ۱`}
            />
            <Stat
              label="همه در هر دور باز کنند"
              value={faNum(finite.cooperate, 0)}
              note={`${faNum(rounds, 0)} دور × ۳`}
            />
            <Stat
              label="همه باز، جز دور آخر"
              value={faNum(coopUntilLast, 0)}
              note="جذاب‌ترین عدد، ولی تعادل نیست"
              tone="warn"
            />
          </div>

          <MatrixBoard game={game} analysis={analysis} caption="دوراهی شفافیت — یک دور">
            <p className="gt-equilibria__note">
              در بازی یک‌دوره‌ای، پنهان‌کاری برای هر دو اکیداً غالب است. تکرارِ باورپذیر با
              افق نامعلوم تنها چیزی است که می‌تواند (باز، باز) را به تعادل پایدار تبدیل کند.
            </p>
          </MatrixBoard>
        </div>
      </div>

      <RamaComparison kind="limo" delta={delta} partner={partner} onPartnerChange={setPartner} />

      <Rule>
        به‌جای تکیه بر نیت خوب، تکرارِ باورپذیر بسازید: افق نامعلوم، سابقهٔ قابل‌مشاهده و
        واکنشِ پیش‌اعلام‌شده. هر چه رابطه کوتاه‌تر و قابل‌قطع‌تر باشد، پنهان‌کاری سود بیشتری
        دارد. شفافیت رادیکال وقتی پایدار است که شفاف نبودن، در دورهای بعد هزینهٔ واقعی داشته
        باشد.
      </Rule>
    </div>
  )
}

/* ── 2. گنبد ماه — شکار گوزن ──────────────────────────────────── */

function LunarFarmScenario({ meta }: { meta: CharterGameMeta }) {
  const [belief, setBelief] = useState(0.6)

  const game = farmGame()
  const analysis = analyze2x2(game)
  const threshold = farmThreshold()
  const invest = farmInvestExpected(belief)
  const safe = farmSafeExpected(belief)
  const investingBest = belief > threshold + EPS
  const safeBest = belief < threshold - EPS

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="دو شریک (متقارن): سرمایه‌گذاری مشترک یا جانب احتیاط">
        <p>
          روی ماه، آب و نور و مسیر پیش‌ساخته نیست. دو شریک می‌توانند در گنبد مشترک سرمایه
          بگذارند یا جانب احتیاط را نگه دارند و سهمشان را از بازار زمین بخوانند. اگر هر دو
          سرمایه بگذارند، گنبدی می‌ماند که هیچ‌کس تنها نمی‌توانست بسازد؛ اگر یکی سرمایه
          بگذارد و دیگری احتیاط کند، سرمایه‌گذار دست‌خالی می‌ماند.
        </p>
        <p>
          این بازی «شکار گوزن» است: دو تعادل خالص دارد — هر دو سرمایه، یا هر دو احتیاط — و
          انتخاب میان این دو به باور و هماهنگی بستگی دارد، نه به یک راهبرد غالب. سؤال اصلی
          این است: به احتمالِ چند درصد باور داری که شریک سرمایه می‌گذارد؟
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="farm-belief"
            label="باور به سرمایه‌گذاری شریک (p)"
            value={belief}
            min={0}
            max={1}
            step={0.01}
            display={faPercent(belief)}
            hint="اگر احتمال p را به شریک نسبت بدهی، کدام کار برایت سود بیشتری دارد؟"
            onChange={setBelief}
          />
          <ThresholdMeter
            value={belief}
            max={1}
            threshold={threshold}
            valueLabel={`باور فعلی: ${faPercent(belief)}`}
            thresholdLabel={`آستانه: ${faPercent(threshold)}`}
            tone={investingBest ? 'good' : safeBest ? 'warn' : 'neutral'}
          />
          <Verdict
            tone={investingBest ? 'good' : safeBest ? 'warn' : 'neutral'}
            title={
              investingBest
                ? 'سرمایه‌گذاری پاسخ بهینه است'
                : safeBest
                  ? 'جانب احتیاط پاسخ بهینه است'
                  : 'دقیقاً روی آستانه'
            }
          >
            {investingBest
              ? `سود مورد انتظار سرمایه‌گذاری ${faNum(invest)} است و سود احتیاط ${faNum(safe)}. اگر هر دو این باور را داشته باشند، به تعادل (سرمایه، سرمایه) می‌رسیم.`
              : safeBest
                ? `سود مورد انتظار احتیاط ${faNum(safe)} است و سود سرمایه‌گذاری ${faNum(invest)}. تعادل (احتیاط، احتیاط) پایدار می‌شود: بی‌ریسک‌تر، ولی خروجی کمتر.`
                : `هر دو کار ${faNum(invest)} می‌دهند. اینجا باورها و انتظارها تعیین می‌کنند کدام تعادل انتخاب شود؛ کوچک‌ترین تغییر در باور، بازی را به یک سو می‌برد.`}
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="سود مورد انتظار سرمایه‌گذاری"
              value={faNum(invest)}
              tone={investingBest ? 'good' : undefined}
            />
            <Stat
              label="سود مورد انتظار احتیاط"
              value={faNum(safe)}
              tone={safeBest ? 'warn' : undefined}
            />
            <Stat
              label="آستانهٔ باور"
              value={faPercent(threshold)}
              note="بالاتر از این، سرمایه‌گذاری می‌چربد"
            />
          </div>

          <MatrixBoard game={game} analysis={analysis} caption="گنبد مشترک — سرمایه‌گذاری یا احتیاط">
            <p className="gt-equilibria__note">
              (سرمایه، سرمایه) با سود ۵ و ۵ بهترین نتیجه برای هر دو است و (احتیاط، احتیاط) با
              سود ۲ و ۲ بدترین تعادل. تعادل آمیخته هم وجود دارد (هر کدام ۵۰٪) با سود ۲٫۵؛ این
              بازی بد نیست چون دیگری بدی نمی‌کند — فقط هماهنگی ندارد.
            </p>
          </MatrixBoard>
        </div>
      </div>

      <Rule>
        آستانهٔ اعتماد را پایین بیاورید و تعهد را عمومی کنید: سرمایه‌گذاری مرحله‌ای، شرط
        توقف روشن و سابقهٔ مشترک. در شکار گوزن، انتظارِ «او قطعاً می‌آید» بخشی از نتیجه است؛
        پس آن را با اطلاع و تعهد بسازید، نه با حدس.
      </Rule>
    </div>
  )
}

/* ── 3. خیابان شلوغ — جوجه (تشدید) ───────────────────────────── */

function LadderScenario({ meta }: { meta: CharterGameMeta }) {
  const [v, setV] = useState(4)
  const [c, setC] = useState(10)
  const [f, setF] = useState(2)

  const params = { v, c, f }
  const game = ladderGame(params)
  const analysis = analyze2x2(game)
  const mixedProb = ladderMixing(params)
  const mixedPayoff = ladderExpected(params)
  const hasMixed = analysis.mixed !== null
  const fEqualsC = Math.abs(f - c) < EPS
  const fAboveC = f > c + EPS
  const tone: Tone = fAboveC ? 'bad' : fEqualsC ? 'warn' : 'neutral'

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="دو طرف (متقارن): تشدید یا عقب‌نشینی">
        <p>
          شب خیابان شلوغ است و سر جای پارک گلاویز شده‌اند. هر طرف می‌تواند کوتاه بیاید یا
          وسط خیابان بایستد. اگر یکی بایستد و دیگری عقب بکشد، ایستاده جایزهٔ «حق با من» را
          می‌برد؛ اگر هر دو بایستند، هر دو خسارت می‌بینند. عقب‌کشیدن مقابل یک ایستاده هم
          بی‌هزینه نیست: بخشی از آبرو می‌رود.
        </p>
        <p>
          این بازی جوجه است: تعادل‌های خالص به‌شکل «یکی می‌ایستد، یکی عقب می‌کشد» و یک تعادل
          آمیخته که در آن هر دو گاهی می‌ایستند. نکتهٔ تلخ این است که تعادل آمیخته از عقب‌نشینی
          دوجانبه بدتر است، ولی عقب‌نشینی دوجانبه تعادل نیست.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="ladder-v"
            label="جایزهٔ ایستادن (v)"
            value={v}
            min={1}
            max={10}
            step={0.5}
            display={faNum(v)}
            hint="وقتی طرف مقابل عقب می‌کشد، ایستاده چقدر می‌برد؟"
            onChange={setV}
          />
          <Slider
            id="ladder-c"
            label="هزینهٔ تصادف (c)"
            value={c}
            min={3}
            max={20}
            step={0.5}
            display={faNum(c)}
            hint="وقتی هر دو می‌ایستند، هر کدام چقدر از دست می‌دهند؟"
            onChange={setC}
          />
          <Slider
            id="ladder-f"
            label="جریمهٔ عقب‌نشینی (f)"
            value={f}
            min={0}
            max={12}
            step={0.5}
            display={faNum(f)}
            hint="مقابل یک ایستاده، عقب‌کشیدن چقدر آبرو می‌برد؟"
            onChange={setF}
          />
          <Verdict tone={tone} title={fAboveC ? 'تشدید غالب شد' : fEqualsC ? 'روی مرز' : 'تعادل آمیخته'}>
            {fAboveC
              ? `چون جریمهٔ عقب‌نشینی از هزینهٔ تصادف بزرگ‌تر است (${faNum(f)} > ${faNum(c)})، ایستادن برای هر دو اکیداً غالب می‌شود. تنها تعادل (تشدید، تشدید) با سود ${faNum(-c)} است.`
              : fEqualsC
                ? `روی مرز (f = c = ${faNum(c)}): عقب‌نشینی و تشدید برای هر دو هم‌ارزند. سه تعادل خالص داری — (تشدید، تشدید)، (تشدید، عقب‌نشینی) و (عقب‌نشینی، تشدید) — و تعادل آمیخته درست روی مرز ناپدید می‌شود.`
                : `هیچ‌کدام غالب نیست: دو تعادل خالص (تشدید، عقب‌نشینی) و (عقب‌نشینی، تشدید)، و یک تعادل آمیخته که هر طرف با احتمال ${faPercent(mixedProb, 1)} تشدید می‌کند. سود مورد انتظار در تعادل آمیخته ${faNum(mixedPayoff)} است — ${
                    mixedPayoff < -EPS
                      ? 'منفی! هر دو از عقب‌نشینی دوجانبه (سود صفر) بدترند، ولی عقب‌نشینی دوجانبه تعادل نیست چون هر کس وسوسه می‌شود یک‌طرفه تشدید کند.'
                      : 'صفر؛ عقب‌نشینی دوجانبه هم صفر است ولی تعادل نیست چون تشدید یک‌طرفه جایزه دارد.'
                  }`}
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            {hasMixed ? (
              <>
                <Stat
                  label="احتمال تشدید هر طرف در تعادل آمیخته"
                  value={faPercent(mixedProb, 1)}
                  note="p = v ÷ (v + c − f)"
                />
                <Stat
                  label="سود مورد انتظار در تعادل آمیخته"
                  value={faNum(mixedPayoff)}
                  tone={mixedPayoff < -EPS ? 'warn' : undefined}
                  note="−p × f"
                />
                <Stat
                  label={
                    f > EPS
                      ? 'عقب‌نشینی دوجانبه (پارِتو برتر از تعادل آمیخته)'
                      : 'عقب‌نشینی دوجانبه'
                  }
                  value={faNum(0)}
                  note={
                    f > EPS
                      ? 'هر کس وسوسهٔ تشدید یک‌طرفه دارد'
                      : 'تعادل نیست؛ تعادل آمیخته هم سود بیشتری نمی‌دهد'
                  }
                />
              </>
            ) : (
              <>
                <Stat
                  label="راهبرد غالب"
                  value={fEqualsC ? 'تشدید (ضعیف)' : 'تشدید (اکید)'}
                  tone="bad"
                  note="برای هر دو طرف"
                />
                <Stat
                  label="سود در تعادل (تشدید، تشدید)"
                  value={faNum(-c)}
                  tone="bad"
                />
                <Stat
                  label="عقب‌نشینی دوجانبه"
                  value={faNum(0)}
                  note="دست‌یافتنی نیست مگر قاعده عوض شود"
                />
              </>
            )}
          </div>

          <MatrixBoard game={game} analysis={analysis} caption="خیابان شلوغ — تشدید یا عقب‌نشینی">
            <p className="gt-equilibria__note">
              در تعادل آمیخته هر دو ضرر می‌کنند، ولی هیچ‌کس نمی‌تواند یک‌طرفه بهتر شود. برای
              رسیدن به عقب‌نشینی دوجانبه باید هزینهٔ تصادف را بالا برد، جریمهٔ عقب‌نشینی را
              پایین آورد، یا یک میانجی و شرط توقفِ پیشینی گذاشت.
            </p>
          </MatrixBoard>
        </div>
      </div>

      <Rule>
        عقب‌نشینی را ارزان و شرافتمندانه کنید، نه تحقیرآمیز؛ و هزینهٔ تصادف را جدی بگیرید. اگر
        جریمهٔ عقب‌کشیدن (f) از هزینهٔ تصادف (c) بزرگ‌تر شود، بازی به سمت تشدید همیشگی می‌رود.
        پیش از جلسهٔ داغ، شرط توقف و میانجی را روی کاغذ بیاورید.
      </Rule>
    </div>
  )
}

/* ── 4. پلاک طلایی — علامت‌دهی پرهزینه ────────────────────────── */

type SignalKey = 'benefit' | 'costLow' | 'costHigh' | 'prior'

function NameplateScenario({ meta }: { meta: CharterGameMeta }) {
  const [params, setParams] = useState({
    benefit: 5,
    costLow: 1,
    costHigh: 6,
    prior: 0.4
  })

  const set = (key: SignalKey, value: number) =>
    setParams((previous) => ({ ...previous, [key]: value }))

  const regime = signalRegime(params)
  const signers = signalSigners(params)
  const posterior = signalPosterior(params)
  const barMax = Math.max(params.benefit, params.costLow, params.costHigh, 1)
  const lowGets = signalPayoff(params, 'low')
  const highGets = signalPayoff(params, 'high')

  const tone: Tone = regime === 'separating' ? 'good' : regime === 'crowded' ? 'warn' : 'bad'
  const verdictTitle =
    regime === 'separating'
      ? 'پلاک جداکننده است'
      : regime === 'crowded'
        ? 'پلاک شلوغ شده است'
        : 'پلاکی در کار نیست'

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="نوع متعهد و نوع مردد؛ ناظر: مشتری‌ها">
        <p>
          مکس پلاک طلایی‌اش را از قلاده آویزان کرده: Max. مشتری‌ها پلاک
          را می‌بینند و به تعهد صاحبش اعتماد می‌کنند. اما اگر پلاک برای هر کسی ارزان باشد، همه
          می‌آویزند و پلاک دیگر خبری نمی‌آورد؛ و اگر برای همه گران باشد، هیچ‌کس نمی‌گیرد.
        </p>
        <p>
          سیگنال فقط وقتی کار می‌کند که برای نوع متعهد ارزان و برای نوع مردد گران باشد. نوع
          خودش را می‌داند و طرف مقابل نه؛ این یک بازی علامت‌دهی است: هزینهٔ پلاک است که حرف
          می‌زند، نه خود پلاک.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="signal-benefit"
            label="سود اعتماد (B)"
            value={params.benefit}
            min={0}
            max={10}
            step={0.5}
            display={faNum(params.benefit)}
            hint="وقتی طرف مقابل باور کند، چقدر برایت می‌ارزد؟"
            onChange={(value) => set('benefit', value)}
          />
          <Slider
            id="signal-cost-low"
            label="هزینهٔ پلاک برای متعهد (c_L)"
            value={params.costLow}
            min={0}
            max={params.costHigh}
            step={0.5}
            display={faNum(params.costLow)}
            hint="هرچه متعهد راحت‌تر پلاک بگیرد، سیگنال ارزان‌تر است."
            onChange={(value) => set('costLow', value)}
          />
          <Slider
            id="signal-cost-high"
            label="هزینهٔ پلاک برای مردد (c_H)"
            value={params.costHigh}
            min={params.costLow}
            max={10}
            step={0.5}
            display={faNum(params.costHigh)}
            hint="هزینهٔ مردد همیشه دست‌کم به اندازهٔ متعهد است."
            onChange={(value) => set('costHigh', value)}
          />
          <Slider
            id="signal-prior"
            label="نرخ پایهٔ تعهد (prior)"
            value={params.prior}
            min={0.05}
            max={0.95}
            step={0.05}
            display={faPercent(params.prior)}
            hint="پیش از دیدن پلاک، چند درصد شریک‌ها متعهدند؟"
            onChange={(value) => set('prior', value)}
          />
        </div>

        <div className="gt-results">
          <div className="gt-viz">
            <h4 className="gt-block__title">هزینه‌ها در برابر سود</h4>
            <BarRow
              label="سود اعتماد (B)"
              value={params.benefit}
              max={barMax}
              display={faNum(params.benefit)}
            />
            <BarRow
              label="هزینهٔ متعهد (c_L)"
              value={params.costLow}
              max={barMax}
              display={faNum(params.costLow)}
              tone={params.costLow < params.benefit ? 'good' : 'warn'}
            />
            <BarRow
              label="هزینهٔ مردد (c_H)"
              value={params.costHigh}
              max={barMax}
              display={faNum(params.costHigh)}
              tone={params.costHigh > params.benefit ? 'good' : 'warn'}
            />
          </div>

          <div className="gt-viz">
            <h4 className="gt-block__title">اعتماد پیش و پس از پلاک</h4>
            <BarRow
              label="نرخ پایه (پیش از دیدن پلاک)"
              value={params.prior}
              max={1}
              display={faPercent(params.prior)}
            />
            <BarRow
              label="باور پس از دیدن پلاک"
              value={posterior}
              max={1}
              display={faPercent(posterior)}
              tone={regime === 'separating' ? 'good' : undefined}
            />
          </div>

          <div className="gt-chips">
            <span className="gt-chip" data-on={signers.low ? 'true' : undefined}>
              متعهد: {signers.low ? 'پلاک می‌گیرد' : 'پلاک نمی‌گیرد'}
            </span>
            <span className="gt-chip" data-on={signers.high ? 'true' : undefined}>
              مردد: {signers.high ? 'پلاک می‌گیرد' : 'پلاک نمی‌گیرد'}
            </span>
            <span className="gt-chip" data-on={regime === 'separating' ? 'true' : undefined}>
              باور به تعهد پس از پلاک: {faPercent(posterior)}
            </span>
          </div>

          <div className="gt-stats">
            <Stat
              label="سود خالص پلاک برای متعهد، اگر باور شود"
              value={faNum(lowGets)}
              note="B − c_L"
              tone={lowGets > 0 ? 'good' : 'warn'}
            />
            <Stat
              label="سود خالص پلاک برای مردد، اگر باور شود"
              value={faNum(highGets)}
              note="B − c_H"
              tone={highGets > 0 ? 'warn' : 'good'}
            />
          </div>

          <Verdict tone={tone} title={verdictTitle}>
            {regime === 'separating'
              ? `فقط نوع متعهد پلاک می‌گیرد، چون ${faNum(params.benefit)} > ${faNum(params.costLow)} و در همان حال ${faNum(params.benefit)} < ${faNum(params.costHigh)}. پس دیدن پلاک باور به تعهد را از ${faPercent(params.prior)} به ${faPercent(1)} می‌برد؛ سیگنال کامل است.`
              : regime === 'crowded'
                ? `پلاک برای هر دو نوع صرف می‌کند (${faNum(params.benefit)} ≥ ${faNum(params.costHigh)}). وقتی همه پلاک بگیرند، پلاک دیگر چیزی را جدا نمی‌کند و باور همان نرخ پایه، ${faPercent(params.prior)}، می‌ماند.`
                : `حتی نوع متعهد هم از پلاک سودی نمی‌برد (${faNum(params.benefit)} ≤ ${faNum(params.costLow)}). هیچ‌کس پلاک نمی‌گیرد و سیگنالی در جریان نیست؛ باور همان نرخ پایه می‌ماند.`}
          </Verdict>
        </div>
      </div>

      <Rule>
        سیگنال را ارزان برای متعهد و گران برای مردد نگه دارید. اگر پلاک را به همه بدهید یا
        هزینه‌اش را برای مردد پایین بیاورید، بازی به حالت «شلوغ» می‌رود و اعتبار پلاک صفر
        می‌شود. هر نشانه‌ای که قرار است خبر بیاورد، باید چیزی را برای صاحبش گران تمام کند.
      </Rule>
    </div>
  )
}

/* ── 5. باغچهٔ زیر خاک — کالای عمومی سه‌نفره ─────────────────── */

function MyceliumScenario({ meta }: { meta: CharterGameMeta }) {
  const [q, setQ] = useState(0.2)
  const [fine, setFine] = useState(2)

  const params = { q, fine }
  const rows = gardenRows(params)
  const dom = gardenDominant(params)
  const expectedFine = q * fine
  const freeRideGain = gardenFreeRideGain()
  const allTend = gardenAllTendPayoff()
  const needQ = freeRideGain / fine
  const thresholdQ = gardenThresholdQ(fine)
  const tie = dom === 'indifferent'

  const tone: Tone = dom === 'tend' ? 'good' : dom === 'free-ride' ? 'warn' : 'neutral'

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="سه شریک (متقارن): نگه‌داشتن باغچه یا سواری مجانی">
        <p>
          زیر باغچهٔ قارچ‌ها، شبکهٔ میسلیومی مثل نورون‌ها کار می‌کند: هر شریک می‌تواند رشته‌هایش
          را نگه دارد و آب و مواد را برساند، یا بنشیند و سواری بگیرد. اگر هر سه نگه دارند،
          هر نفر {faNum(allTend, 1)} می‌گیرد. اما فرستادن رشته‌ها برای هر فرد ۲ هزینه دارد و
          فقط ۱٫۵ به خودش برمی‌گردد؛ پس بدون بازرسی، سواری مجانی وسوسه‌انگیز است.
        </p>
        <p>
          بازرسی تصادفی با احتمال q و جریمهٔ F جلوی این وسوسه را می‌گیرد. سؤال این است: جرم
          مورد انتظار (q × F) باید از سود سواری مجانی ({faNum(freeRideGain)}) بیشتر باشد تا
          نگه‌داشتن باغچه برای همه عاقلانه شود.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="garden-q"
            label="احتمال بازرسی (q)"
            value={q}
            min={0.05}
            max={0.9}
            step={0.05}
            display={faPercent(q)}
            hint="چقدر باورپذیر است که تخلف دیده شود؟"
            onChange={setQ}
          />
          <Slider
            id="garden-fine"
            label="جریمهٔ کشف‌شدن (F)"
            value={fine}
            min={0.25}
            max={4}
            step={0.25}
            display={faNum(fine)}
            hint="هزینهٔ واقعی تخلف برای کسی که گیر می‌افتد."
            onChange={setFine}
          />
          <ThresholdMeter
            value={q}
            max={1}
            threshold={thresholdQ}
            valueLabel={`بازرسی فعلی: ${faPercent(q)}`}
            thresholdLabel={
              needQ > 1 ? 'آستانه: بیش از ۱۰۰٪' : `آستانه: ${faPercent(needQ, 1)}`
            }
            tone={tone}
          />
          <Verdict
            tone={tone}
            title={
              dom === 'tend'
                ? 'بازرسی باورپذیر است'
                : dom === 'free-ride'
                  ? 'بازرسی کافی نیست'
                  : 'دقیقاً روی مرز'
            }
          >
            {dom === 'tend'
              ? `جرم مورد انتظار ${faNum(expectedFine)} از سود سواری مجانی ${faNum(freeRideGain)} بیشتر است. نگه‌داشتن اکیداً غالب است و تعادل یکتا: هر سه نفر نگه می‌دارند؛ سود هر نفر ${faNum(allTend, 1)}.`
              : dom === 'free-ride'
                ? `جرم مورد انتظار ${faNum(expectedFine)} از سود سواری مجانی ${faNum(freeRideGain)} کمتر است. سواری مجانی اکیداً غالب است و تعادل یکتا: هر سه نفر سواری می‌کنند؛ سود هر نفر ${faNum(-expectedFine)}.`
                : `جرم مورد انتظار دقیقاً برابر سود سواری مجانی است (${faNum(expectedFine)}). هر سه نفر بین دو کار بی‌تفاوت‌اند؛ هر ۸ نمایه (۲ به قوت ۳) تعادل نش است. این مرز شکننده است: کوچک‌ترین تغییر در q یا F بازی را به یکی از دو حالت اکید می‌برد.`}
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="جرم مورد انتظار (q × F)"
              value={faNum(expectedFine)}
              tone={dom === 'tend' ? 'good' : dom === 'free-ride' ? 'warn' : undefined}
              note={`سود سواری مجانی: ${faNum(freeRideGain)}`}
            />
            <Stat
              label="سود هر نفر وقتی همه نگه دارند"
              value={faNum(allTend, 1)}
              tone="good"
              note="۳ × ۱٫۵ − ۲"
            />
            <Stat
              label="سود هر نفر وقتی همه سواری کنند"
              value={faNum(-expectedFine)}
              tone={dom === 'free-ride' ? 'warn' : undefined}
            />
          </div>

          <div className="gt-tablewrap">
            <table className="gt-matrix gt-matrix--garden">
              <caption className="gt-matrix__caption">
                <span>سود هر شریک بر اساس رفتار دو شریک دیگر</span>
                <span className="gt-matrix__hint">
                  عدد پررنگ = پاسخ بهینه در آن ردیف
                </span>
              </caption>
              <thead>
                <tr>
                  <th scope="col">دیگران که نگه می‌دارند</th>
                  <th scope="col">سود نگه‌داشتن</th>
                  <th scope="col">سود سواری مجانی</th>
                  <th scope="col">پاسخ بهینه</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.others}>
                    <th scope="row">
                      {row.others === 0 ? 'هیچ‌کدام' : `${faNum(row.others, 0)} نفر`}
                    </th>
                    <td className="gt-matrix__cell">
                      <span
                        className="gt-pay"
                        data-best={row.tendBest ? 'true' : undefined}
                      >
                        {faNum(row.tend)}
                      </span>
                    </td>
                    <td className="gt-matrix__cell">
                      <span
                        className="gt-pay"
                        data-best={row.freeRideBest ? 'true' : undefined}
                      >
                        {faNum(row.freeRide)}
                      </span>
                    </td>
                    <td className="gt-matrix__cell">
                      {row.freeRideBest && row.tendBest
                        ? 'هر دو (بی‌تفاوت)'
                        : row.freeRideBest
                          ? 'سواری مجانی'
                          : 'نگه‌داشتن'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Rule>
        اقتصاد رابطه فقط مهربانی نیست: باید بازرسیِ باورپذیر و هزینهٔ واقعیِ تخلف داشته باشد.
        رابطه‌ای که فقط به نیت خوب تکیه کند، در تعادل به سواری مجانی می‌افتد. q و F را با هم
        تنظیم کنید — بازرسی نمایشی یا جریمهٔ نمادین بازی را عوض نمی‌کند.
      </Rule>
    </div>
  )
}

/* ── 6. فرش قرمز — جنگ فرسایشی ───────────────────────────────── */

function EntourageScenario({ meta }: { meta: CharterGameMeta }) {
  const [c, setC] = useState(1)
  const [prize, setPrize] = useState(6)
  const [deadline, setDeadline] = useState(3)

  const params = { c, V: prize }
  const exitProb = attritionExitProb(params)
  const expectedMonths = attritionMonths(params)
  const dissipation = attritionDissipation(params)
  const deadlineDissipation = attritionDeadlineDissipation(params, deadline)
  const deadlineHit = attritionDeadlineHit(params, deadline)
  const saved = Math.max(0, dissipation - deadlineDissipation)
  const barMax = Math.max(dissipation, deadlineDissipation, 1)

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="دو طرف (متقارن): بمان یا برو">
        <p>
          روی فرش قرمز، دو گروه از همراهان منتظرند تا ببینند کدام زودتر از ایستگاه می‌رود. هر
          ماه که هر دو بمانند، هر دو هزینهٔ انتظار می‌دهند؛ اگر یکی برود و دیگری بماند، ماندنی
          جایزهٔ توجه را می‌برد. هیچ‌کس دوست ندارد اول برود — و این دقیقاً همان جایی است که
          زمان می‌سوزد.
        </p>
        <p>
          این بازی جنگ فرسایشی است: در هر ماه هر دو هم‌زمان تصمیم می‌گیرند بمانند یا بروند. در
          تعادل آمیخته، هر طرف با احتمال p خارج می‌شود و با احتمال ۱ − p می‌ماند. مهلت بازبینی
          از پیش‌توافق‌شده، فرسایش را کوتاه می‌کند — چون خروج را به یک تاریخ مشخص گره می‌زند.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="attrition-c"
            label="هزینهٔ انتظار در هر ماه (c)"
            value={c}
            min={0.25}
            max={3}
            step={0.25}
            display={faNum(c)}
            hint="هر ماه که هر دو می‌مانند، هر کدام چقدر هزینه می‌دهند؟"
            onChange={setC}
          />
          <Slider
            id="attrition-v"
            label="جایزهٔ ماندن (V)"
            value={prize}
            min={2}
            max={10}
            step={0.5}
            display={faNum(prize)}
            hint="اگر طرف مقابل اول برود، برای ماندنی چقدر می‌ارزد؟"
            onChange={setPrize}
          />
          <Slider
            id="attrition-deadline"
            label="مهلت بازبینی (D ماه)"
            value={deadline}
            min={1}
            max={12}
            step={1}
            display={`${faNum(deadline, 0)} ماه`}
            hint="تاریخی که هر دو از پیش توافق کرده‌اند تا وضعیت را بازبینی کنند."
            onChange={setDeadline}
          />
          <Verdict tone="neutral" title="مهلت چه می‌کند؟">
            مهلت، فرسایش مورد انتظار را از {faNum(dissipation)} به {faNum(deadlineDissipation)}{' '}
            کم می‌کند (صرفه‌جویی {faNum(saved)}). با احتمال {faPercent(deadlineHit, 1)} هر دو تا
            آن روز سرِ پا مانده‌اند؛ بقیهٔ مسیرها پیش از مهلت با خروج یکی تمام می‌شود.
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="احتمال خروج هر طرف در هر ماه"
              value={faPercent(exitProb, 1)}
              note="p = c ÷ (V + c)"
            />
            <Stat
              label="ماه‌های مورد انتظار"
              value={`${faNum(expectedMonths, 1)} ماه`}
              note="۱ ÷ (p(۲ − p))"
            />
            <Stat
              label="فرسایش بدون مهلت"
              value={faNum(dissipation)}
              note="۲V² ÷ (۲V + c)"
              tone="warn"
            />
            <Stat
              label="فرسایش تا مهلت"
              value={faNum(deadlineDissipation)}
              note={`مهلت ${faNum(deadline, 0)} ماهه`}
              tone="good"
            />
            <Stat
              label="احتمال رسیدن هر دو به مهلت"
              value={faPercent(deadlineHit, 1)}
              note="(۱ − p) به قوت ۲D"
            />
            <Stat label="صرفه‌جویی مهلت" value={faNum(saved)} />
          </div>

          <div className="gt-viz">
            <h4 className="gt-block__title">فرسایش مورد انتظار</h4>
            <BarRow
              label="بدون مهلت"
              value={dissipation}
              max={barMax}
              display={faNum(dissipation)}
              tone="warn"
            />
            <BarRow
              label={`با مهلت ${faNum(deadline, 0)} ماهه`}
              value={deadlineDissipation}
              max={barMax}
              display={faNum(deadlineDissipation)}
              tone="good"
            />
          </div>
        </div>
      </div>

      <Rule>
        مهلت بازبینی را قبل از شروع ماجرا بنویسید و همان‌جا بگویید اگر تا آن روز تمام نشد، چه
        اتفاقی می‌افتد. خروج، شکست نیست؛ ادامهٔ بی‌سقف است که فرسایشی است. تاریخ خروج و معیارش
        را شفاف کنید تا رفتن، تصمیمِ از پیش‌گرفته‌شده باشد نه شکستِ ناگهانی.
      </Rule>
    </div>
  )
}

/* ── 7. تقسیم گنبدهای ماه — چانه‌زنی نش ─────────────────────── */

function BargainScenario({ meta }: { meta: CharterGameMeta }) {
  const [d1, setD1] = useState(0.2)
  const [d2, setD2] = useState(0.2)

  const params = { d1, d2 }
  const outcome = nashBargain(params)
  const range = bargainRange(params)
  const borderline = outcome.agreement && outcome.surplus <= EPS
  const tone: Tone = !outcome.agreement ? 'bad' : borderline ? 'warn' : 'good'

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="شریک اول و شریک دوم؛ کیک = سهم کامل ایستگاه (۱)">
        <p>
          دو شریک باید تصمیم بگیرند سهمشان از ایستگاه ماه را چطور تقسیم کنند. هر کدام اگر
          مذاکره شکست بخورد، گزینهٔ بیرونی دارد: زمینی روی کرهٔ زمین یا قراردادی با یک شرکت
          حمل‌ونقل. هرچه گزینهٔ بیرونی‌ات بهتر باشد، سهم بیشتری از کیک می‌گیری — حتی اگر
          صدایت را بلند نکنی.
        </p>
        <p>
          این بازی همکارانه است: راه‌حل چانه‌زنی نش می‌گوید مازاد کیک (۱ منهای جمع گزینه‌های
          بیرونی) را طوری تقسیم کنید که حاصل‌ضربِ سود اضافهٔ دو طرف بیشترین مقدار شود. نتیجه:
          هر کس گزینهٔ بیرونی‌اش را می‌گیرد به‌علاوهٔ نصف مازاد.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="bargain-d1"
            label="گزینهٔ بیرونی شریک اول (d₁)"
            value={d1}
            min={0}
            max={0.9}
            step={0.05}
            display={faNum(d1)}
            hint="اگر توافق نشود، شریک اول چقدر از کیک را جای دیگری می‌گیرد؟"
            onChange={setD1}
          />
          <Slider
            id="bargain-d2"
            label="گزینهٔ بیرونی شریک دوم (d₂)"
            value={d2}
            min={0}
            max={0.9}
            step={0.05}
            display={faNum(d2)}
            hint="اگر توافق نشود، شریک دوم چقدر از کیک را جای دیگری می‌گیرد؟"
            onChange={setD2}
          />
          <Verdict tone={tone} title={!outcome.agreement ? 'توافق ممکن نیست' : borderline ? 'توافق فقط روی مرز' : 'توافق ممکن است'}>
            {!outcome.agreement
              ? `مجموع گزینه‌های بیرونی (${faNum(d1 + d2)}) از کل کیک بزرگ‌تر است. حتی سقف پیشنهاد به شریک دوم (۱ − d₁ = ${faNum(1 - d1)}) از کف او (d₂ = ${faNum(d2)}) کمتر است. با همین کیک توافقی نیست؛ باید کیک بزرگ‌تر شود یا یکی از گزینه‌های بیرونی پایین بیاید.`
              : borderline
                ? `مازاد صفر است؛ هر کس دقیقاً گزینهٔ بیرونی‌اش را می‌گیرد: شریک اول ${faNum(outcome.x1)} و شریک دوم ${faNum(outcome.x2)}. هیچ سود اضافه‌ای برای تقسیم نیست.`
                : `مازاد ${faNum(outcome.surplus)} بین دو طرف مساوی تقسیم می‌شود: هر کس ${faNum(outcome.gainEach)} بیشتر از گزینهٔ بیرونی‌اش می‌گیرد. سهم نهایی: شریک اول ${faNum(outcome.x1)} و شریک دوم ${faNum(outcome.x2)}.`}
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="مازاد قابل تقسیم"
              value={faNum(outcome.surplus)}
              tone={outcome.surplus < -EPS ? 'bad' : outcome.surplus <= EPS ? 'warn' : 'good'}
              note="۱ − d₁ − d₂"
            />
            <Stat
              label="سهم شریک اول"
              value={outcome.agreement ? faNum(outcome.x1) : '—'}
              note="(۱ + d₁ − d₂) ÷ ۲"
            />
            <Stat
              label="سهم شریک دوم"
              value={outcome.agreement ? faNum(outcome.x2) : '—'}
              note="(۱ + d₂ − d₁) ÷ ۲"
            />
            <Stat
              label="سود اضافهٔ هر طرف"
              value={outcome.agreement ? faNum(outcome.gainEach) : '—'}
              note="مازاد ÷ ۲"
            />
            <Stat
              label="بازهٔ توافق فردی‌عاقلانه برای شریک دوم"
              value={
                outcome.agreement
                  ? `[${faNum(range.min)} ، ${faNum(range.max)}]`
                  : 'تهی'
              }
              note="از d₂ تا ۱ − d₁"
            />
          </div>

          {outcome.agreement ? (
            <div className="gt-split">
              <h4 className="gt-block__title">تقسیم کیک</h4>
              <div className="gt-split__bar" dir="ltr" aria-hidden="true">
                <span
                  className="gt-split__seg gt-split__seg--1"
                  style={{ width: `${Math.max(0, Math.min(100, outcome.x1 * 100))}%` }}
                />
                <span
                  className="gt-split__seg gt-split__seg--2"
                  style={{ width: `${Math.max(0, Math.min(100, outcome.x2 * 100))}%` }}
                />
              </div>
              <div className="gt-split__legend">
                <span>
                  <i className="gt-split__dot gt-split__dot--1" aria-hidden="true" />
                  شریک اول: {faNum(outcome.x1)}
                </span>
                <span>
                  <i className="gt-split__dot gt-split__dot--2" aria-hidden="true" />
                  شریک دوم: {faNum(outcome.x2)}
                </span>
              </div>
            </div>
          ) : (
            <p className="gt-split gt-split--none">
              کیکی برای تقسیم نیست: گزینه‌های بیرونی از کل کیک بزرگ‌ترند.
            </p>
          )}

          <p className="gt-equilibria__note">
            راه‌حل نش یک انتخاب هنجاری است: کارایی، تقارن و استقلال از مقیاس سود. «منصفانه» اینجا
            فقط در همین معنای فنی است؛ حکم اخلاقی مطلق نیست. قدرت چانه‌زنی از گزینهٔ بیرونی
            می‌آید، نه از بلندی صدا.
          </p>
        </div>
      </div>

      <Rule>
        قبل از مذاکره، گزینهٔ بیرونی هر دو طرف را روی کاغذ بیاورید. سهم نش هر کس برابر است با
        نصف کیک به‌علاوهٔ نصف اختلاف دو گزینهٔ بیرونی — یعنی هرچه گزینهٔ بیرونی‌ات بهتر باشد،
        سهمت بیشتر است. اگر می‌خواهی سهم بهتری بگیری، گزینهٔ بیرونی‌ات را قوی‌تر کن، نه صدایت
        را بلندتر.
      </Rule>
    </div>
  )
}

/* ── 8. رهگذر — معضل داوطلب ──────────────────────────────────── */

function StrangerScenario({ meta }: { meta: CharterGameMeta }) {
  const [n, setN] = useState(5)
  const [p, setP] = useState(0.5)
  const [cost, setCost] = useState(3)
  const [benefit, setBenefit] = useState(10)

  const params = { n, p, cost, benefit }
  const q = watchVolunteerProb(params)
  const alarm = watchAlarmProb(params)
  const unseen = watchUnseenProb(params)
  const volunteers = watchExpectedVolunteers(params)
  const social = watchSocialPayoff(params)
  const viable = benefit > cost
  const tone: Tone = !viable ? 'bad' : alarm >= 0.5 ? 'good' : 'warn'

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="اهالی دهکده (n نفر): هشدار بدهند یا سکوت کنند">
        <p>
          رهگذری وارد دهکده می‌شود و هر کس ممکن است او را ببیند. اگر دست‌کم یک نفر هشدار دهد،
          دهکده به‌موقع آماده می‌شود؛ اما هر کس که هشدار دهد هزینهٔ شخصی می‌پردازد: سرزنش،
          بی‌اعتنایی یا حرف‌های «این‌ها توهم‌های پیرزن است». اگر هیچ‌کس هشدار ندهد، همه چیز به
          عادت همیشگی برمی‌گردد تا وقتی دیر شده باشد.
        </p>
        <p>
          این معضل داوطلب است. هرچه اهالی بیشتر باشند، هر نفر راحت‌تر با خودش می‌گوید «یکی
          دیگر می‌بیند و هشدار می‌دهد». همین پخش‌شدن مسئولیت، احتمال هشدار را کم می‌کند — نه
          بی‌خیالی مردم را بیشتر.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="stranger-n"
            label="تعداد اهالی (n)"
            value={n}
            min={2}
            max={12}
            step={1}
            display={`${faNum(n, 0)} نفر`}
            hint="چند نفر می‌توانند رهگذر را ببینند و تصمیم بگیرند؟"
            onChange={setN}
          />
          <Slider
            id="stranger-p"
            label="احتمال دیدن رهگذر (p)"
            value={p}
            min={0.1}
            max={0.9}
            step={0.05}
            display={faPercent(p)}
            hint="هر نفر با چه احتمالی اصلاً متوجه ورود او می‌شود؟"
            onChange={setP}
          />
          <Slider
            id="stranger-cost"
            label="هزینهٔ هشدار برای هر نفر (c)"
            value={cost}
            min={1}
            max={8}
            step={0.5}
            display={faNum(cost)}
            hint="چقدر برای یک نفر هزینه دارد که حرفش را بزند؟"
            onChange={setCost}
          />
          <Slider
            id="stranger-benefit"
            label="ارزش نجات دهکده (B)"
            value={benefit}
            min={4}
            max={15}
            step={0.5}
            display={faNum(benefit)}
            hint="اگر هشدار به‌موقع برسد، چقدر برای دهکده ارزش دارد؟"
            onChange={setBenefit}
          />
          <Verdict
            tone={tone}
            title={
              !viable
                ? 'هیچ‌کس داوطلب نمی‌شود'
                : alarm >= 0.5
                  ? 'هشدار ممکن است، ولی بی‌صاحب'
                  : 'سکوت جمعی محتمل‌تر است'
            }
          >
            {!viable
              ? `هزینهٔ هشدار (${faNum(cost)}) از ارزش نجات (${faNum(benefit)}) کمتر نیست؛ پس حتی اگر کسی ببیند، هشدار دادن به نفع او نیست. در تعادل هیچ‌کس هشدار نمی‌دهد و احتمال هشدار صفر است.`
              : `وقتی هر نفر با احتمال ${faPercent(p)} رهگذر را ببیند، در تعادل آمیخته هر کدام از کسانی که دیده‌اند با احتمال ${faPercent(q, 1)} هشدار می‌دهند. احتمال اینکه دست‌کم یک هشدار به دهکده برسد ${faPercent(alarm, 1)} و احتمال اینکه هیچ‌کس حتی نبیند ${faPercent(unseen, 1)} است.`}
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="احتمال رسیدن هشدار"
              value={faPercent(alarm, 1)}
              tone={tone}
              note="دست‌کم یک نفر هشدار می‌دهد"
            />
            <Stat
              label="احتمال دیده نشدن رهگذر"
              value={faPercent(unseen, 1)}
              note={`(۱ − p) به قوت ${faNum(n, 0)}`}
            />
            <Stat
              label="احتمال هشدار هر بیننده"
              value={faPercent(q, 1)}
              note="در تعادل آمیخته"
            />
          </div>

          <div className="gt-stats gt-stats--compact">
            <Stat
              label="داوطلب مورد انتظار"
              value={`${faNum(volunteers, 2)} نفر`}
              note="n × p × q"
            />
            <Stat
              label="ارزش خالص مورد انتظار دهکده"
              value={faNum(social)}
              tone={tone}
              note="B × احتمال هشدار − c × داوطلبان"
            />
            <Stat
              label="نسبت هزینه به فایده"
              value={benefit > 0 ? faPercent(cost / benefit, 1) : '—'}
              note="هرچه کمتر، داوطلبانه‌تر"
            />
          </div>

          <div className="gt-viz">
            <h4 className="gt-block__title">سرنوشت رهگذر در نگاه دهکده</h4>
            <BarRow
              label="دست‌کم یک هشدار می‌رسد"
              value={alarm}
              max={1}
              display={faPercent(alarm, 1)}
              tone={tone}
            />
            <BarRow
              label="هر بیننده هشدار می‌دهد"
              value={q}
              max={1}
              display={faPercent(q, 1)}
            />
            <BarRow
              label="هیچ‌کس او را نمی‌بیند"
              value={unseen}
              max={1}
              display={faPercent(unseen, 1)}
              tone="warn"
            />
          </div>
        </div>
      </div>

      <Rule>
        هشدار را به «همه» نسپارید؛ به یک نفر مشخص با کانال روشن و کم‌هزینه بسپارید تا گفتنش
        گران نباشد. هرچه تعداد ناظران بیشتر و مسئولیت مبهم‌تر شود، احتمال اینکه کسی حرف بزند
        کمتر می‌شود. نشانه‌های زودهنگام را عمومی کنید تا «توهم پیرزن» به هزینهٔ شخصی یک نفر
        تبدیل نشود.
      </Rule>
    </div>
  )
}

/* ── 9. کیسهٔ طلا — بازی اولتیماتوم ───────────────────────────── */

type GoldSettings = { threshold: number; setThreshold: (threshold: number) => void }

function GoldbagScenario({ meta, threshold, setThreshold }: { meta: CharterGameMeta } & GoldSettings) {
  const [offer, setOffer] = useState(0.3)

  const outcome = ultimatumOutcome({ offer, threshold })
  const bestOffer = ultimatumBestOffer(threshold)
  const bestShare = ultimatumBestProposerShare(threshold)
  const overpaying = outcome.accepted && offer > bestOffer + 0.01
  const tone: Tone = !outcome.accepted ? 'bad' : overpaying ? 'warn' : 'good'

  return (
    <div className="gt-scene">
      <ScenarioHead meta={meta} players="پیشنهاددهنده و طرف مقابل (پذیرنده)">
        <p>
          مکس کیسهٔ طلا را روی میز می‌گذارد و به یک نفر پیشنهاد می‌دهد: این سهم تو، بقیه مال
          من. طرف مقابل می‌تواند بپذیرد یا رد کند؛ اگر رد کند، هیچ‌کس چیزی نمی‌برد و کیسه بسته
          می‌ماند. مکس فکر می‌کند چون او کیف را دارد، اهرم دستِ اوست — اما تصمیم آخر با کسی
          است که حاضر نیست سهم تحقیرآمیز را بپذیرد.
        </p>
        <p>
          این بازی اولتیماتوم است. اگر پذیرنده فقط پول را بسنجد، هر مقدار مثبتی را قبول می‌کند و
          پیشنهاددهنده می‌تواند تقریباً همهٔ کیسه را برای خودش نگه دارد. اما وقتی «کف کرامت»
          بالاتر از صفر است، ارزان‌ترین پیشنهادِ قابل‌قبول هم بالا می‌رود؛ حتی اگر رد کردن برای
          پذیرنده صفر باشد.
        </p>
      </ScenarioHead>

      <div className="gt-scene__body">
        <div className="gt-controls">
          <h4 className="gt-block__title">اهرم‌های بازی</h4>
          <Slider
            id="goldbag-offer"
            label="پیشنهاد آزمایشی (سهم طرف مقابل)"
            value={offer}
            min={0}
            max={0.9}
            step={0.05}
            display={faPercent(offer)}
            hint="خودت یک پیشنهاد را امتحان کن؛ پایین‌تر، سه شخصیت مستقل از این لغزنده بازی می‌کنند."
            onChange={setOffer}
          />
          <Slider
            id="goldbag-threshold"
            label="کف پذیرش طرف مقابل"
            value={threshold}
            min={0}
            max={0.8}
            step={0.05}
            display={faPercent(threshold)}
            hint="زیر این مقدار، پیشنهاد را تحقیرآمیز می‌بیند و رد می‌کند."
            onChange={setThreshold}
          />
          <ThresholdMeter
            value={offer}
            max={1}
            threshold={threshold}
            valueLabel={`پیشنهاد آزمایشی: ${faPercent(offer)}`}
            thresholdLabel={`کف پذیرش: ${faPercent(threshold)}`}
            tone={tone}
          />
          <Verdict
            tone={tone}
            title={
              !outcome.accepted
                ? 'پیشنهاد رد می‌شود'
                : overpaying
                  ? 'قبول می‌شود، ولی بیش از لازم می‌دهد'
                  : 'پیشنهاد قبول می‌شود'
            }
          >
            {!outcome.accepted
              ? `طرف مقابل پیشنهاد ${faPercent(offer)} را کمتر از کف کرامتش (${faPercent(threshold)}) می‌داند و رد می‌کند. در نتیجه پیشنهاددهنده هم دست‌خالی می‌ماند.`
              : `قبول می‌شود: پیشنهاددهنده ${faPercent(outcome.proposer)} و طرف مقابل ${faPercent(outcome.responder)} از کیسه را می‌گیرند. ارزان‌ترین پیشنهادِ قابل‌قبول ${faPercent(bestOffer)} است.`}
          </Verdict>
        </div>

        <div className="gt-results">
          <div className="gt-stats">
            <Stat
              label="پیشنهاد آزمایشی"
              value={faPercent(offer)}
              note={`کف پذیرش: ${faPercent(threshold)}`}
            />
            <Stat
              label="سهم پیشنهاددهنده"
              value={faPercent(outcome.proposer)}
              tone={tone}
            />
            <Stat
              label="سهم طرف مقابل"
              value={faPercent(outcome.responder)}
            />
          </div>

          <div className="gt-stats gt-stats--compact">
            <Stat
              label="بهترین پیشنهاد برای مکس"
              value={faPercent(bestOffer)}
              note="ارزان‌ترین پیشنهاد قابل‌قبول"
            />
            <Stat
              label="سهم مکس در آن پیشنهاد"
              value={faPercent(bestShare)}
              note="۱ − کف پذیرش"
            />
            <Stat
              label="وضعیت"
              value={outcome.accepted ? 'قبول' : 'رد'}
              tone={tone}
              note={overpaying ? 'می‌شد کمتر داد' : undefined}
            />
          </div>
        </div>
      </div>

      <RamaComparison kind="goldbag" threshold={threshold} />

      <Rule>
        پیشنهاد فقط وقتی پذیرفته می‌شود که به کف کرامت طرف مقابل برسد، نه فقط وقتی از صفر
        بیشتر باشد. کسی که کیف طلا را دارد به‌ظاهر قدرت را در دست دارد، اما کف پذیرشِ طرف
        مقابل سقف سود او را تعیین می‌کند. پیش از آزمودن آدم‌ها با کیسهٔ طلا، بدانید که رد شدن
        پیشنهاد برای شما هم صفر می‌سازد.
      </Rule>
    </div>
  )
}

/* ── Lab shell ─────────────────────────────────────────────────── */

function renderScenario(meta: CharterGameMeta, limo: LimoSettings, gold: GoldSettings) {
  switch (meta.id) {
    case 'limo':
      return <LimoScenario meta={meta} {...limo} />
    case 'lunar-farm':
      return <LunarFarmScenario meta={meta} />
    case 'ladder':
      return <LadderScenario meta={meta} />
    case 'nameplate':
      return <NameplateScenario meta={meta} />
    case 'mycelium':
      return <MyceliumScenario meta={meta} />
    case 'entourage':
      return <EntourageScenario meta={meta} />
    case 'bargain':
      return <BargainScenario meta={meta} />
    case 'stranger':
      return <StrangerScenario meta={meta} />
    case 'goldbag':
      return <GoldbagScenario meta={meta} {...gold} />
  }
}

export function CharterGames() {
  const [active, setActive] = useState<string | null>(null)
  const [phase, setPhase] = useState<TablePhase>('lobby')
  const [session, setSession] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const [delta, setDelta] = useState(0.6)
  const [partner, setPartner] = useState<LimoPartner>('responsive')
  const [threshold, setThreshold] = useState(0.4)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const stageTitleRef = useRef<HTMLHeadingElement | null>(null)
  const lobbyRef = useRef<HTMLDivElement | null>(null)

  const activeMeta = charterGames.find((meta) => meta.id === active) ?? null
  const showcase = activeMeta
    ? (gameShowcases[activeMeta.id] ?? fallbackShowcase)
    : fallbackShowcase
  const castTable: CastTable | null = active === 'limo'
    ? { kind: 'limo', delta, partner }
    : active === 'goldbag' ? { kind: 'goldbag', threshold } : null

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!active) return
    const frame = window.requestAnimationFrame(() => {
      stageRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      })
      stageTitleRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [active, session])

  const startRound = (id: string) => {
    setActive(id)
    setPhase('playing')
    setInteracted(false)
    setDelta(0.6)
    setPartner('responsive')
    setThreshold(0.4)
    setSession((value) => value + 1)
  }

  const chooseGame = (id: string) => {
    if (id === active && phase === 'playing') {
      stageRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      })
      stageTitleRef.current?.focus({ preventScroll: true })
      return
    }
    startRound(id)
  }

  const finishRound = () => {
    setPhase('result')
    setSession((value) => value + 1)
  }

  const replayRound = () => {
    if (activeMeta) startRound(activeMeta.id)
  }

  const playNext = () => {
    if (!activeMeta) return
    const index = charterGames.findIndex((meta) => meta.id === activeMeta.id)
    const next = charterGames[(index + 1) % charterGames.length]
    startRound(next.id)
  }

  const backToLobby = () => {
    setActive(null)
    setPhase('lobby')
    setInteracted(false)
    window.setTimeout(() => {
      lobbyRef.current?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      })
      lobbyRef.current?.focus({ preventScroll: true })
    }, 0)
  }

  const pickRandom = () => {
    const pool = charterGames.filter((meta) => meta.id !== active)
    const options = pool.length > 0 ? pool : charterGames
    const pick = options[Math.floor(Math.random() * options.length)]
    chooseGame(pick.id)
  }

  useEffect(() => {
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && active) backToLobby()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [active])

  return (
    <section
      id="games"
      className="charter-games gt-casino"
      aria-labelledby="games-title"
    >
      <header className="gt-head gt-casino__head">
        <div>
          <span className="gt-house">
            <span className="gt-house__suits" aria-hidden="true">
              ♠ ♥ ♦ ♣
            </span>
            میز راما · سالن بازی‌های استراتژیک
          </span>
          <h2 id="games-title" className="gt-head__title">
            {faDigits(charterGames.length)} بازی از دنیای راما
          </h2>
          <p className="gt-head__lede">
            یک کارت را انتخاب کنید تا میزش از بالا بیاید پایین. اهرم‌ها را جابه‌جا کنید،
            تعادل‌ها را ببینید و وقتی دست تمام شد، نتیجه را بخوانید. این ابزار تشخیص است، نه
            پیش‌بینی؛ تعادل هم پیش‌بینی است، نه توصیهٔ اخلاقی.
          </p>
        </div>
        <div className="gt-head__deco" aria-hidden="true">
          <span>♠</span>
          <span className="gt-head__deco-divider" />
          <span>♦</span>
        </div>
      </header>

      <div className="gt-lobby" id="gt-lobby" ref={lobbyRef} tabIndex={-1}>
        <div className="gt-lobby__bar">
          <div>
            <h3 className="gt-lobby__title">لابی میزها</h3>
            <p className="gt-lobby__sub">یکی را انتخاب کن؛ میز همان‌جا پایین باز می‌شود.</p>
          </div>
          <button type="button" className="gt-shuffle" onClick={pickRandom}>
            <span aria-hidden="true">♣</span>
            میز شانس
          </button>
        </div>

        <div className="gt-cards" aria-label="بازی‌های قابل انتخاب">
          {charterGames.map((meta) => {
            const selected = active === meta.id
            const game = gameShowcases[meta.id] ?? fallbackShowcase
            return (
              <button
                key={meta.id}
                type="button"
                className="gt-card"
                data-active={selected ? 'true' : undefined}
                aria-pressed={selected}
                aria-controls={selected ? 'gt-stage' : undefined}
                onClick={() => chooseGame(meta.id)}
              >
                <span className="gt-card__media" aria-hidden="true">
                  <img src={meta.image.src} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="gt-card__shade" aria-hidden="true" />
                <span className="gt-card__top">
                  <span className="gt-card__chip" aria-hidden="true">
                    {meta.index}
                  </span>
                  <span className="gt-card__suit" aria-hidden="true">
                    {game.suit}
                  </span>
                </span>
                <span className="gt-card__body">
                  <span className="gt-card__family">{meta.family}</span>
                  <span className="gt-card__title">{meta.title}</span>
                  <span className="gt-card__blurb">{game.blurb}</span>
                  <span className="gt-card__cta">
                    {selected && phase === 'playing'
                      ? 'روی میز است'
                      : selected && phase === 'result'
                        ? 'دست تمام شد'
                        : 'بیاورش روی میز'}
                    <span aria-hidden="true">←</span>
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {activeMeta ? (
        <div
          id="gt-stage"
          ref={stageRef}
          className="gt-stage"
          data-phase={phase}
          role="region"
          aria-labelledby="gt-stage-title"
        >
          <div className="gt-stage__bar">
            <div className="gt-stage__id">
              <span className="gt-stage__chip" aria-hidden="true">
                {activeMeta.index}
              </span>
              <div className="gt-stage__titles">
                <span className="gt-stage__kicker">{activeMeta.kicker}</span>
                <h3 id="gt-stage-title" ref={stageTitleRef} tabIndex={-1}>
                  {activeMeta.title}
                </h3>
              </div>
            </div>

            <ol className="gt-steps" aria-label="مراحل بازی">
              <li data-state="done">
                <span aria-hidden="true">۱</span>
                انتخاب
              </li>
              <li data-state={phase === 'playing' ? 'active' : 'done'}>
                <span aria-hidden="true">۲</span>
                بازی
              </li>
              <li data-state={phase === 'result' ? 'active' : 'idle'}>
                <span aria-hidden="true">۳</span>
                نتیجه
              </li>
            </ol>

            <div className="gt-stage__tools">
              {phase === 'playing' ? (
                <button type="button" className="gt-finish gt-finish--top" onClick={finishRound}>
                  پایان دست
                </button>
              ) : null}
              <button
                type="button"
                className="gt-close"
                onClick={backToLobby}
                aria-label="بازگشت به لابی و بستن میز"
                title="بازگشت به لابی"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>

          <div
            key={`${activeMeta.id}-${session}`}
            className="gt-stage__felt"
            data-phase={phase}
          >
            {phase === 'result' ? (
              <div className="gt-outcome" role="region" aria-labelledby="gt-outcome-title">
                <p className="sr-only" role="status" aria-live="polite">
                  دست تمام شد. {showcase.resultTitle}
                </p>
                <span className="gt-outcome__suit" aria-hidden="true">
                  {showcase.suit}
                </span>
                <span className="gt-outcome__kicker">نتیجهٔ دست · {activeMeta.family}</span>
                <h3 id="gt-outcome-title" className="gt-outcome__title">
                  {showcase.resultTitle}
                </h3>
                <p className="gt-outcome__text">{showcase.result}</p>
                {castTable && <RamaComparison {...castTable} />}
                <div className="gt-outcome__lever">
                  <span>اهرم کلیدی این میز</span>
                  <strong>{showcase.lever}</strong>
                </div>
                <a className="gt-outcome__principle" href={activeMeta.principle.href}>
                  <span>اصل مرام‌نامه</span>
                  اصل {activeMeta.principle.num} · {activeMeta.principle.title}
                </a>
                <div className="gt-outcome__actions">
                  <button type="button" className="gt-btn gt-btn--gold" onClick={replayRound}>
                    یک دست دیگر
                  </button>
                  <button type="button" className="gt-btn gt-btn--gold" onClick={playNext}>
                    بازی بعدی
                    <span aria-hidden="true">←</span>
                  </button>
                  <button type="button" className="gt-btn gt-btn--ghost" onClick={backToLobby}>
                    انتخاب از لابی
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="gt-playhint">
                  <span className="gt-playhint__dot" aria-hidden="true" />
                  {castTable
                    ? 'اهرم‌ها را جابه‌جا کن و پایین میز ببین مکس، پسر برتر و رهگذر چه انتخابی می‌کنند.'
                    : 'اهرم‌ها را جابه‌جا کن و تعادل را روی میز ببین؛ هر وقت آماده بودی «پایان دست» را بزن.'}
                </p>
                <div
                  className="gt-panel glass"
                  role="group"
                  aria-label={`میز بازی ${activeMeta.title}`}
                  onPointerDown={() => setInteracted(true)}
                  onChange={() => setInteracted(true)}
                  onKeyDown={() => setInteracted(true)}
                >
                  {renderScenario(activeMeta, { delta, setDelta, partner, setPartner }, { threshold, setThreshold })}
                </div>
                <div className="gt-finishbar" data-ready={interacted ? 'true' : undefined}>
                  <div className="gt-finishbar__text">
                    <strong>
                      {interacted ? 'میز آمادهٔ جمع‌بندی است' : 'نوبت توست؛ اهرم‌ها را امتحان کن'}
                    </strong>
                    <span>
                      {interacted
                        ? 'با دکمهٔ روبه‌رو دست را تمام کن و جمع‌بندی این بازی را ببین.'
                        : 'یکی از کنترل‌ها را تغییر بده تا اثرش را روی تعادل ببینی.'}
                    </span>
                  </div>
                  <button type="button" className="gt-finish" onClick={finishRound}>
                    پایان دست و دیدن نتیجه
                    <span aria-hidden="true">←</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <p className="gt-lobby__hint">
          <span aria-hidden="true">♠</span>
          یک کارت را انتخاب کن؛ میز بازی همان‌جا از بالا پایین می‌آید.
          <span aria-hidden="true">♠</span>
        </p>
      )}

      <aside className="gt-synthesis glass" aria-labelledby="gt-synthesis-title">
        <h3 id="gt-synthesis-title" className="gt-synthesis__title">
          از تعادل تا تصمیم
        </h3>
        <div className="gt-synthesis__grid">
          <article className="gt-synthesis__card">
            <h4>تعادل، پیش‌بینی است نه توصیه</h4>
            <p>
              نش می‌گوید اگر همه عاقلانه بازی کنند و همین قواعد برقرار بمانند، کدام نمایه
              پایدار است. نمی‌گوید کدام نتیجه منصفانه یا اخلاقی است. در بازی خیابان، وقتی جریمهٔ
              عقب‌نشینی مثبت است، تعادل آمیخته سود منفی می‌دهد و عقب‌نشینی دوجانبه سود صفر —
              ولی دومی تعادل نیست.
              مرام‌نامه تصمیم می‌گیرد کدام تعادل را با تغییر قاعده به سمت بهتری ببرد.
            </p>
          </article>
          <article className="gt-synthesis__card">
            <h4>مدل، ساده‌سازی است</h4>
            <p>
              اعداد سود، واحد خیالی‌اند تا ساختار بازی دیده شود؛ نه اندازه‌گیری اعتماد یا
              رابطه. قبل از استفاده بپرسید کدام هزینه و کدام منفعت واقعاً در تصمیم شما وزن
              دارند و مدل کجا ساده‌سازی کرده است. خروجی این ابزار یک لنگر برای گفتگوست، نه
              حکم نهایی.
            </p>
          </article>
          <article className="gt-synthesis__card">
            <h4>قاعده را عوض کن، نه نیت را</h4>
            <p>
              هر سناریو یک اهرم مشخص دارد: تکرار و سابقه (لیموزین)، آستانهٔ باور (گنبد)، هزینهٔ
              تصادف و جریمهٔ عقب‌نشینی (خیابان)، هزینهٔ افتراقی سیگنال (پلاک)، بازرسی و جریمه
              (باغچه)، مهلت خروج (فرش قرمز)، گزینهٔ بیرونی (ماه)، مسئولیت مشخص و کم‌هزینهٔ هشدار
              (رهگذر) و کف کرامت طرف مقابل (کیسهٔ طلا). تغییر نیت بدون تغییر این اهرم‌ها معمولاً
              به همان تعادل برمی‌گردد.
            </p>
          </article>
          <article className="gt-synthesis__card">
            <h4>مرز مدل را جدی بگیر</h4>
            <p>
              این بازی‌ها بیشتر ایستا یا تک‌مرحله‌ای‌اند و فرض می‌کنند ترجیحات ثابت و اطلاعات
              مشترک است. در واقعیت احساسات، قدرت نامتقارن، اخلاق و قراردادها روی میز هستند.
              بازی را برای دیدن ساختار استفاده کنید، نه برای توجیه تصمیمی که از قبل گرفته‌اید.
            </p>
          </article>
        </div>
      </aside>
    </section>
  )
}
