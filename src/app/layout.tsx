import type { Metadata } from 'next'
import { fontClasses } from '@/lib/fonts'
import { themeScript } from '@/lib/theme-script'
import './globals.css'
import '../../public/spt/liquid-glass.css'
import Script from 'next/script'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { ToastProvider } from '@/components/providers/ToastProvider'
import { PerformanceMonitor } from '@/components/providers/PerformanceMonitor'
import { getBaseUrl } from '@/lib/auth/url'

export const metadata: Metadata = {
  title: {
    default: 'Harcoutian Study Hub — Modern Academic Platform',
    template: '%s | Harcoutian Study Hub',
  },
  description:
    'Harcoutian Study Hub: An independent, unofficial student study portal featuring canonical syllabus roadmaps, verified lecture notes, previous year question papers (PYQs), digital academic library, and calculators for HBTU undergraduate engineering and management programs.',
  metadataBase: new URL(getBaseUrl()),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Harcoutian Study Hub',
    title: 'Harcoutian Study Hub — Modern Academic Platform',
    description:
      'Independent student study portal with syllabus roadmaps, lecture notes, PYQs, and digital library for HBTU programs.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-lg-system=""
      suppressHydrationWarning
      className={fontClasses}
    >
      <head>
        <meta name="theme-color" content="#8b1e32" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Script src="/spt/liquid-glass.js" strategy="afterInteractive" type="module" />
        <ThemeProvider>
          <ToastProvider>
            {process.env.NODE_ENV === 'development' && <PerformanceMonitor />}
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
