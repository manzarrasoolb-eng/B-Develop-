import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth-form'
import { getCurrentUser } from '@/lib/session'

export const metadata: Metadata = {
  title: 'Sign up | Nexus3D Studio',
}

export default async function SignUpPage() {
  if (await getCurrentUser()) redirect('/')

  return <AuthForm mode="sign-up" />
}
