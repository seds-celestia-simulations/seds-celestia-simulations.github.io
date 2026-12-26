import type { Metadata } from 'next'
import { Bitcount_Prop_Double, IBM_Plex_Mono, Inter } from 'next/font/google'
import '@/styles/globals.css'
import { GlyphOffset } from '@/components/layout/GlyphOffset'

const bitcount = Bitcount_Prop_Double({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bitcount',
  display: 'swap',
  adjustFontFallback: false,
})

const plexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-plex-mono',
  display: 'swap',
})

const inter = Inter({
  weight: ['400', '600'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SEDS Celestia Simulations',
  description: 'SEDS Celestia Simulations — a student computational research team.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bitcount.variable} ${plexMono.variable} ${inter.variable}`}>
      <body>
        {children}
        <GlyphOffset />
      </body>
    </html>
  )
}
