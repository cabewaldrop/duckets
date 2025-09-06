import type { Metadata } from 'next'
import { Commissioner } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

const commissioner = Commissioner({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-commissioner'
})

export const metadata: Metadata = {
  title: 'Duckets - Deploy to ECS with Ease',
  description: 'Vercel-like deployment platform for AWS ECS backends',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${commissioner.variable} font-sans`}>
        <ClerkProvider 
          afterSignOutUrl="/"
          signInUrl="/signin"
          signUpUrl="/signup"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "shadow-none"
            }
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}
