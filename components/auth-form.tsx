'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

type AuthMode = 'sign-in' | 'sign-up'
type SocialProvider = 'google' | 'github'
type PendingAction = 'email' | SocialProvider

const GENERIC_ERROR =
  'We could not complete that request. Check your details and try again.'

const SOCIAL_PROVIDERS: { id: SocialProvider; label: string }[] = [
  { id: 'google', label: 'Google' },
  { id: 'github', label: 'GitHub' },
]

const inputClassName =
  'h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary'

const secondaryButtonClassName =
  'flex h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-sm font-medium text-foreground transition-colors hover:bg-border/40 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60'

const primaryButtonClassName =
  'flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60'

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null,
  )

  const isSignUp = mode === 'sign-up'
  const isPending = pendingAction !== null

  const handleEmailSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setPendingAction('email')

    const { error: authError } = isSignUp
      ? await authClient.signUp.email({ email, password, name })
      : await authClient.signIn.email({ email, password })

    setPendingAction(null)

    if (authError) {
      setError(GENERIC_ERROR)
      return
    }

    router.push('/')
    router.refresh()
  }

  const handleSocialSignIn = async (provider: SocialProvider) => {
    setError(null)
    setPendingAction(provider)

    const { error: socialError } = await authClient.signIn.social({
      provider,
      callbackURL: '/',
    })

    if (socialError) {
      setPendingAction(null)
      setError(GENERIC_ERROR)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12 text-foreground">
      <section
        aria-labelledby="auth-title"
        className="flex w-full max-w-sm flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <header className="flex flex-col gap-1">
          <p className="text-sm font-medium text-primary">Nexus3D Studio</p>
          <h1 id="auth-title" className="text-2xl font-semibold tracking-tight">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isSignUp
              ? 'Sign up to start building 3D apps.'
              : 'Sign in to continue to your studio.'}
          </p>
        </header>

        <div className="flex flex-col gap-3">
          {SOCIAL_PROVIDERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSocialSignIn(id)}
              disabled={isPending}
              className={secondaryButtonClassName}
            >
              {pendingAction === id ? 'Redirecting...' : `Continue with ${label}`}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span>or continue with email</span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>

        <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                autoComplete="name"
                className={inputClassName}
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              className={inputClassName}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className={inputClassName}
            />
            {isSignUp && (
              <p className="text-xs text-muted-foreground">
                Use at least 8 characters.
              </p>
            )}
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className={primaryButtonClassName}
          >
            {pendingAction === 'email'
              ? 'Please wait...'
              : isSignUp
                ? 'Create account'
                : 'Sign in'}
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <Link
            href={isSignUp ? '/sign-in' : '/sign-up'}
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </Link>
        </p>
      </section>
    </main>
  )
}
