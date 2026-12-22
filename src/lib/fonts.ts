import { Plus_Jakarta_Sans, Outfit, JetBrains_Mono } from 'next/font/google'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans-loaded',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display-loaded',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-loaded',
  preload: false,
  display: 'swap',
})

export const fontClasses = `${plusJakartaSans.variable} ${outfit.variable} ${jetbrainsMono.variable}`
