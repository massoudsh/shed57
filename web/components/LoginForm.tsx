'use client'

import { useActionState } from 'react'
import { loginAction } from '@/app/auth/login/actions'

async function loginFormAction(_prev: { error?: string } | null, formData: FormData) {
  return (await loginAction(formData)) ?? null
}

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction, pending] = useActionState(loginFormAction, null)

  return (
    <div className="w-full max-w-md space-y-6 rounded-xl border border-border bg-card/80 p-8 backdrop-blur">
      <h1 className="text-center text-2xl font-bold">ورود به پنل</h1>
      {state?.error ? <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <form action={formAction} className="space-y-4">
        <input type="hidden" name="redirect" value={redirectTo} />
        <div>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input id="email" name="email" type="email" required className="w-full rounded-md border px-3 py-2" placeholder="Email" />
        </div>
        <div>
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input id="password" name="password" type="password" required className="w-full rounded-md border px-3 py-2" placeholder="Password" />
        </div>
        <button type="submit" disabled={pending} className="vf-btn vf-btn--default vf-btn--md w-full">
          {pending ? '…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
