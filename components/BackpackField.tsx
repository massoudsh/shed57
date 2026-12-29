'use client'

import { useEffect, useMemo, useState } from 'react'
import { faDigits } from '@/lib/persian'
import {
  BACKPACK_CATEGORIES,
  BACKPACK_ESSENTIAL_ITEMS,
  BACKPACK_FIGURES,
  BACKPACK_SIZES,
  BACKPACK_TOTAL_ITEMS
} from '@/lib/backpack'

const STORAGE_KEY = 'noqte:backpack:checked'

type CheckedMap = Record<string, boolean>

const ALL_ITEMS = BACKPACK_CATEGORIES.flatMap((category) =>
  category.items.map((item) => ({ ...item, category: category.key }))
)

export function BackpackField() {
  const [checked, setChecked] = useState<CheckedMap>({})
  const [active, setActive] = useState<string>('all')
  const [onlyEssentials, setOnlyEssentials] = useState(false)
  const [ready, setReady] = useState(false)
  const [figure, setFigure] = useState<string>(BACKPACK_FIGURES[0]?.key ?? '')

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') {
          const next: CheckedMap = {}
          for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
            if (value === true) next[key] = true
          }
          setChecked(next)
        }
      }
    } catch {
      // Storage unavailable; checklist still works for this visit.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // Ignore quota / privacy-mode errors.
    }
  }, [checked, ready])

  const checkedCount = useMemo(
    () => ALL_ITEMS.filter((item) => checked[item.id]).length,
    [checked]
  )

  const checkedEssentials = useMemo(
    () => ALL_ITEMS.filter((item) => item.essential && checked[item.id]).length,
    [checked]
  )

  const percent = BACKPACK_TOTAL_ITEMS
    ? Math.round((checkedCount / BACKPACK_TOTAL_ITEMS) * 100)
    : 0

  const visibleCategories = useMemo(() => {
    return BACKPACK_CATEGORIES.map((category) => ({
      ...category,
      items: category.items.filter((item) => (onlyEssentials ? item.essential : true))
    })).filter((category) => {
      if (category.items.length === 0) return false
      if (active === 'all') return true
      return category.key === active
    })
  }, [active, onlyEssentials])

  const activeFigure =
    BACKPACK_FIGURES.find((item) => item.key === figure) ?? BACKPACK_FIGURES[0]

  const toggleItem = (id: string) => {
    setChecked((previous) => {
      const next = { ...previous }
      if (next[id]) delete next[id]
      else next[id] = true
      return next
    })
  }

  const resetChecked = () => setChecked({})

  return (
    <section id="backpack" className="backpack" aria-labelledby="backpack-title">
      <header className="backpack__head">
        <span className="eyebrow">کولهٔ آدم آی‌تی</span>
        <h2 id="backpack-title" className="backpack__title">
          چه چیزی برداریم که کم و کامل باشد؟
        </h2>
        <p className="backpack__lede">
          این فهرست برای کسی است که لپ‌تاپش را همه‌جا با خود می‌برد: از جلسهٔ صبح تا
          پرواز شبانه. آیتم‌ها را تیک بزن تا بدانی چقدر آماده‌ای؛ انتخاب‌هایت در همین
          مرورگر ذخیره می‌شود.
        </p>
      </header>

      <div className="backpack__panel glass">
        <div className="backpack__meter">
          <div className="backpack__meter-text">
            <strong>{faDigits(checkedCount)}</strong>
            <span>
              از {faDigits(BACKPACK_TOTAL_ITEMS)} قلم چیده شده
            </span>
          </div>
          <div
            className="backpack__bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="پیشرفت چیدن کوله"
          >
            <span style={{ width: `${percent}%` }} />
          </div>
          <div className="backpack__meter-meta">
            <span>
              ضروری‌ها: {faDigits(checkedEssentials)} از {faDigits(BACKPACK_ESSENTIAL_ITEMS)}
            </span>
            <button
              type="button"
              className="backpack__reset"
              onClick={resetChecked}
              disabled={checkedCount === 0}
            >
              شروع از نو
            </button>
          </div>
        </div>

        <div className="backpack__filters">
          <div className="backpack__chips" role="group" aria-label="انتخاب دسته">
            <button
              type="button"
              className="backpack__chip"
              aria-pressed={active === 'all'}
              onClick={() => setActive('all')}
            >
              همه
            </button>
            {BACKPACK_CATEGORIES.map((category) => (
              <button
                key={category.key}
                type="button"
                className="backpack__chip"
                aria-pressed={active === category.key}
                onClick={() => setActive(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <label className="backpack__switch">
            <input
              type="checkbox"
              checked={onlyEssentials}
              onChange={(event) => setOnlyEssentials(event.target.checked)}
            />
            <span>فقط ضروری‌ها</span>
          </label>
        </div>

        <div className="backpack__groups">
          {visibleCategories.length === 0 ? (
            <p className="backpack__empty">در این دسته مورد ضروری‌ای نیست؛ فیلتر را بردار.</p>
          ) : (
            visibleCategories.map((category) => (
              <div key={category.key} className="backpack-group">
                <div className="backpack-group__head">
                  <span className="backpack-group__kicker">{category.kicker}</span>
                  <h3 className="backpack-group__title">{category.label}</h3>
                  <p className="backpack-group__desc">{category.desc}</p>
                </div>
                <ul className="backpack-items">
                  {category.items.map((item) => {
                    const isChecked = Boolean(checked[item.id])
                    return (
                      <li key={item.id}>
                        <label
                          className="backpack-item"
                          data-checked={isChecked ? 'true' : 'false'}
                          htmlFor={`bp-item-${item.id}`}
                        >
                          <input
                            id={`bp-item-${item.id}`}
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleItem(item.id)}
                          />
                          <span className="backpack-item__check" aria-hidden="true" />
                          <span className="backpack-item__body">
                            <span className="backpack-item__top">
                              <span className="backpack-item__name">{item.name}</span>
                              {item.essential ? (
                                <span className="backpack-item__badge">ضروری</span>
                              ) : null}
                            </span>
                            <span className="backpack-item__note">{item.note}</span>
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="backpack__figures">
        <div className="backpack__section-head">
          <span className="eyebrow">مستندات کوله</span>
          <h3 className="backpack__subtitle">آن‌ها چه در کوله می‌گذارند؟</h3>
          <p className="backpack__sublede">
            دو نام که همیشه در بحث «سبک‌بودن» می‌آیند؛ یکی فهرست کاملش را نوشته و
            دیگری فقط از عادت‌هایش گفته. فرقشان را صادقانه نگه داشته‌ایم.
          </p>
        </div>

        <div className="backpack__figure-tabs" role="tablist" aria-label="چهره‌ها">
          {BACKPACK_FIGURES.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`bp-tab-${item.key}`}
              aria-selected={activeFigure?.key === item.key}
              aria-controls={`bp-panel-${item.key}`}
              className="backpack__figure-tab"
              onClick={() => setFigure(item.key)}
            >
              <span className="backpack__figure-initials" aria-hidden="true">
                {item.initials}
              </span>
              <span className="backpack__figure-tab-text">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </span>
            </button>
          ))}
        </div>

        {activeFigure ? (
          <article
            key={activeFigure.key}
            id={`bp-panel-${activeFigure.key}`}
            role="tabpanel"
            aria-labelledby={`bp-tab-${activeFigure.key}`}
            className="backpack-figure glass"
          >
            <div className="backpack-figure__head">
              <div>
                <h4 className="backpack-figure__name">{activeFigure.name}</h4>
                <p className="backpack-figure__bag">{activeFigure.bag}</p>
              </div>
              <a
                className="backpack-figure__source"
                href={activeFigure.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{activeFigure.sourceTitle}</span>
                <span className="backpack-figure__meta">{activeFigure.sourceMeta}</span>
              </a>
            </div>

            <p className="backpack-figure__intro">{activeFigure.intro}</p>

            <div className="backpack-figure__grid">
              <ul className="backpack-principles">
                {activeFigure.principles.map((principle) => (
                  <li key={principle.title} className="backpack-principle">
                    <h5>{principle.title}</h5>
                    <p>{principle.text}</p>
                  </li>
                ))}
              </ul>
              <ul className="backpack-lists">
                {activeFigure.lists.map((list) => (
                  <li key={list.label} className="backpack-list">
                    <span className="backpack-list__label">{list.label}</span>
                    <p>{list.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            {activeFigure.caution ? (
              <p className="backpack-figure__caution">{activeFigure.caution}</p>
            ) : null}
          </article>
        ) : null}
      </div>

      <div className="backpack__sizes">
        <div className="backpack__section-head">
          <span className="eyebrow">چند لیتر؟</span>
          <h3 className="backpack__subtitle">اندازهٔ کوله، اندازهٔ تصمیم‌هاست</h3>
        </div>
        <ul className="backpack-size-list">
          {BACKPACK_SIZES.map((size) => (
            <li key={size.key} className="backpack-size glass">
              <span className="backpack-size__tag">{size.tag}</span>
              <strong className="backpack-size__label">{size.label}</strong>
              <h4 className="backpack-size__title">{size.title}</h4>
              <p className="backpack-size__text">{size.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="backpack__note">
        این فهرست بر اساس راهنمای مستند ویتالیک بوترین (۲۰۲۲) دربارهٔ کولهٔ ۴۰ لیتری و
        عادت‌های ثبت‌شدهٔ جک دورسی تنظیم شده، و موارد عمومیِ توصیه‌شده برای سفر کاری
        به آن اضافه شده است. دو چهره لزوماً همهٔ این اقلام را با خود نمی‌برند؛
        «ضروری» یعنی برای یک آدم آی‌تی در سفر کاری بیشترین کاربرد را دارد.
      </p>
    </section>
  )
}
