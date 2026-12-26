'use client'

import { useEffect, useRef, useState } from 'react'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!menuOpen) {
      if (lastFocus.current && typeof lastFocus.current.focus === 'function') {
        try {
          lastFocus.current.focus()
        } catch {
          // ignore
        }
      }
      lastFocus.current = null
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.querySelector('main')?.setAttribute('inert', '')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    lastFocus.current = document.activeElement as HTMLElement | null
    return () => {
      document.body.style.overflow = prevOverflow
      document.querySelector('main')?.removeAttribute('inert')
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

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
          <details
            className="site-nav-mobile"
            open={menuOpen}
            onToggle={(e) => setMenuOpen(e.currentTarget.open)}
          >
            <summary>
              <span className="menu-open-label">Menu</span>
              <span className="menu-close-label">Close</span>
            </summary>
            <ul className="site-nav-mobile-list">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={() => setMenuOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  )
}
