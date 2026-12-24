import Link from 'next/link'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="page-content" style={{ padding: '80px 20px' }}>
        <h1
          className="pixel-letter"
          style={{ display: 'inline-block', fontSize: 96, border: '1px solid var(--fg)', padding: '8px 20px' }}
        >
          404
        </h1>
        <p style={{ marginTop: 32, fontSize: 24 }}>
          <Link href="/" style={{ textDecoration: 'underline' }}>
            Back home
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
