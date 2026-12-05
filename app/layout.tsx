import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Nexus3D Studio: Build 3D Apps & Games',
  description:
    'Nexus3D Studio is a browser-based workspace for building 3D apps and games. Sign in with email, Google, or GitHub.',
  verification: {
    google: 'TMfWJPpYRjudys5RnE9KZwqHCyFBXsEKAs5pA4S3O2Y',
  },
}

export const viewport: Viewport = {
  themeColor: '#0b0f19',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
