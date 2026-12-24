import Link from 'next/link'
import { Logo } from '@/components/icons'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Posts', href: '/posts' },
  { label: 'Projects', href: '/projects' },
  { label: 'Team', href: '/team' },
  { label: 'Find us', href: '#find-us' },
]

export function SiteNav() {
  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link href="/" className="site-nav-logo" aria-label="SEDS Celestia Simulations home">
          <Logo size={60} />
        </Link>
        <nav aria-label="Main">
          <ul className="site-nav-links">
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="site-nav-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <details className="site-nav-mobile">
            <summary>
              <span className="menu-open-label">Menu</span>
              <span className="menu-close-label">Close</span>
            </summary>
            <ul className="site-nav-mobile-list">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  )
}
