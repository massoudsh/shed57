'use client'

import { useState } from 'react'

export function NewsletterSignup() {
  const [status, setStatus] = useState('')

  return (
    <section className="newsletter-signup mt-8 border-t border-border/60 pt-6" aria-labelledby="newsletter-heading">
      <h2 id="newsletter-heading" className="text-base font-semibold">
        دریافت به‌روزرسانی‌ها
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">ایمیل خود را وارد کنید تا نوشته‌های تازه را دریافت کنید.</p>
      <form
        className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-start"
        onSubmit={async (event) => {
          event.preventDefault()
          setStatus('در حال ارسال…')
          const form = event.currentTarget
          const data = new FormData(form)
          const res = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              email: data.get('email'),
              website: data.get('website')
            })
          })
          const json = (await res.json()) as { message?: string }
          setStatus(json.message ?? (res.ok ? 'ثبت شد.' : 'خطا'))
          if (res.ok) form.reset()
        }}
      >
        <div className="relative flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            ایمیل
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="ایمیل شما"
            className="card-surface w-full rounded-md px-3 py-2 text-sm outline-none transition-colors focus:border-primary"
          />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute opacity-0 pointer-events-none h-0 w-0" />
        </div>
        <button type="submit" className="vf-btn vf-btn--default vf-btn--md">
          ثبت
        </button>
      </form>
      <p className="mt-2 text-sm" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  )
}
