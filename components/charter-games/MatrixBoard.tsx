import type { ReactNode } from 'react'
import { faNum, faPercent, type Analysis2x2, type Matrix2x2 } from '@/lib/charter-games'

const EPS = 1e-9

export function MatrixBoard({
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

