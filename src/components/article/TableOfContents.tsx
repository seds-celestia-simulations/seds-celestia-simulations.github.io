'use client'

import { useEffect, useRef, useState } from 'react'
import type { Heading } from '@/lib/mdx'

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!headings.length) return
    const update = () => {
      let current = headings[0]?.id ?? null
      for (const h of headings) {
        const el = document.getElementById(h.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 120) current = h.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (rafRef.current != null) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null
        update()
      })
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [headings])

  if (!headings.length) return null

  return (
    <nav className="toc" aria-label="Table of contents">
      <ol className="toc-list">
        {headings.map((h, i) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className="toc-item"
              aria-current={active === h.id ? 'location' : undefined}
              onClick={(e) => {
                const el = document.getElementById(h.id)
                if (!el) return
                e.preventDefault()
                const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
                history.replaceState(null, '', `#${h.id}`)
                setActive(h.id)
              }}
            >
              <span className="toc-number">{String(i + 1).padStart(2, '0')}</span>
              <span className="toc-label">{h.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
