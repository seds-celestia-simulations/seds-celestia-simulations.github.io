import Link from 'next/link'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="page-content not-found-main">
        <h1 className="not-found-code" aria-label="404">
          404
        </h1>
        <p className="not-found-text">
          <Link href="/" className="not-found-link">
            Back home
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
