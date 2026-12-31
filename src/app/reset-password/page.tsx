'use client'

import { useEffect, useState } from 'react'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export default function ResetPasswordPage() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null)
  const [ready, setReady] = useState(false)
  const [valid, setValid] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!url || !key) {
      setMessage('Supabase configuration is missing.')
      setReady(true)
      return
    }

    const client = createClient(url, key, {
      auth: {
        flowType: 'implicit',
        detectSessionInUrl: true,
        persistSession: true,
        autoRefreshToken: true,
      },
    })

    setSupabase(client)

    let active = true

    client.auth.getSession().then(({ data, error }) => {
      if (!active) return

      if (error || !data.session) {
        setMessage(
          'This reset link is invalid or has expired. Please request a new one.',
        )
      } else {
        setValid(true)
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname,
        )
      }

      setReady(true)
    })

    return () => {
      active = false
    }
  }, [])

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!supabase) return

    if (password.length < 8) {
      setMessage('Your password must be at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords don't match.")
      return
    }

    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.updateUser({ password })

    setLoading(false)

    if (error) {
      setMessage(error.message)
      return
    }

    setSuccess(true)
    setValid(false)
    setMessage('Your password has been updated successfully.')
  }

  return (
    <main className='min-h-screen bg-[#0b0d12] text-white flex items-center justify-center px-5 py-12'>
      <div className='w-full max-w-[420px]'>
        <a
          href='/'
          className='inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition mb-12'
        >
          <span>←</span> Back to nurastudy
        </a>

        <div className='mb-8'>
          <div className='mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-xl'>
            ✳
          </div>

          <p className='mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40'>
            Account recovery
          </p>

          <h1 className='text-3xl font-semibold tracking-tight'>
            {success ? "You're all set." : 'Reset your password.'}
          </h1>

          <p className='mt-3 text-sm leading-6 text-white/50'>
            {success
              ? 'Your new password is ready. You can now sign in with it.'
              : 'Choose a new password for your nurastudy account.'}
          </p>
        </div>

        {!ready ? (
          <p className='text-sm text-white/50'>Verifying your reset link...</p>
        ) : success ? (
          <a
            href='/'
            className='flex w-full items-center justify-center rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition hover:bg-white/90'
          >
            Back to sign in
          </a>
        ) : valid ? (
          <form onSubmit={handleReset} className='space-y-4'>
            <div className='space-y-2'>
              <label className='text-sm text-white/70'>New password</label>
              <input
                type='password'
                autoComplete='new-password'
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='At least 8 characters'
                className='w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-white/30'
              />
            </div>

            <div className='space-y-2'>
              <label className='text-sm text-white/70'>Confirm password</label>
              <input
                type='password'
                autoComplete='new-password'
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder='Enter your password again'
                className='w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm outline-none transition placeholder:text-white/25 focus:border-white/30'
              />
            </div>

            {message && (
              <p role='alert' className='text-sm text-red-400'>
                {message}
              </p>
            )}

            <button
              type='submit'
              disabled={loading}
              className='w-full rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50'
            >
              {loading ? 'Updating password...' : 'Update password'}
            </button>
          </form>
        ) : (
          <div className='space-y-4'>
            <p
              role='alert'
              className='rounded-xl border border-red-400/20 bg-red-400/[0.06] p-4 text-sm leading-6 text-red-300'
            >
              {message || 'Unable to verify your reset link.'}
            </p>
            <a
              href='/'
              className='flex w-full items-center justify-center rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition hover:bg-white/90'
            >
              Back to sign in
            </a>
          </div>
        )}

        <p className='mt-10 text-center text-xs text-white/25'>
          nurastudy · A little progress, every day.
        </p>
      </div>
    </main>
  )
}
