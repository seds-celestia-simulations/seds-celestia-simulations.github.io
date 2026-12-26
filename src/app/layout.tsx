import type { Metadata } from 'next'
import '@/styles/globals.css'
import { GlyphOffset } from '@/components/layout/GlyphOffset'

export const metadata: Metadata = {
  title: 'SEDS Celestia Simulations',
  description: 'SEDS Celestia Simulations — a student computational research team.',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <GlyphOffset />
      </body>
    </html>
  )
}
