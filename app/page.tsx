import { redirect } from 'next/navigation'
import { SignOutButton } from '@/components/sign-out-button'
import { StudioFrame } from '@/components/studio-frame'
import { getCurrentUser } from '@/lib/session'

export default async function HomePage() {
  const user = await getCurrentUser()
  if (!user) redirect('/sign-in')

  return (
    <main className="flex h-svh flex-col bg-background text-foreground">
      <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 text-sm">
        <p className="min-w-0 truncate text-muted-foreground">
          Signed in as <span className="text-foreground">{user.email}</span>
        </p>
        <SignOutButton />
      </header>
      <StudioFrame />
    </main>
  )
}
