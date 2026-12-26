'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { PixelHeading } from '@/components/layout/PixelHeading'
import { MemberRow } from './MemberRow'
import type { TeamYear } from '@/lib/schema'

type Props = {
  years: TeamYear[]
  defaultOpenYear: number
  className?: string
  headingAs?: 'h1' | 'h2'
  showAllLink?: boolean
}

export function TeamAccordion({
  years,
  defaultOpenYear,
  className,
  headingAs = 'h2',
  showAllLink = true,
}: Props) {
  const fallback = years[0]?.year
  const initial = years.some((y) => y.year === defaultOpenYear) ? defaultOpenYear : fallback
  const [openYear, setOpenYear] = useState<number | undefined>(initial)
  const LabelTag = headingAs === 'h1' ? 'h2' : 'h3'
  const anchorRef = useRef<{ el: HTMLElement; top: number } | null>(null)

  const selectYear = (year: number, blockEl: HTMLElement | null) => {
    if (openYear === year) return
    if (blockEl) anchorRef.current = { el: blockEl, top: blockEl.getBoundingClientRect().top }
    setOpenYear(year)
  }

  useLayoutEffect(() => {
    const anchor = anchorRef.current
    if (!anchor) return
    anchorRef.current = null
    let raf = 0
    const stop = () => cancelAnimationFrame(raf)
    const pin = () => {
      const delta = anchor.el.getBoundingClientRect().top - anchor.top
      if (Math.abs(delta) > 0.5) window.scrollBy(0, delta)
      raf = requestAnimationFrame(pin)
    }
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName === 'height') stop()
    }
    anchor.el.addEventListener('transitionend', onTransitionEnd)
    window.addEventListener('wheel', stop, { passive: true, once: true })
    window.addEventListener('touchstart', stop, { passive: true, once: true })
    const timeout = window.setTimeout(stop, 600)
    raf = requestAnimationFrame(pin)
    return () => {
      stop()
      window.clearTimeout(timeout)
      anchor.el.removeEventListener('transitionend', onTransitionEnd)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
    }
  }, [openYear])

  return (
    <section className={`team-section ${className ?? ''}`} aria-label="Team">
      <div className="team-heading">
        <PixelHeading
          as={headingAs}
          text="Team"
          letterSize={96}
          restSize={64}
          color="var(--blue)"
          box={{ width: 69, height: 81 }}
          className="pixel-heading-team"
          style={{ width: '100%', height: 104 }}
        />
      </div>
      <div className="team-headers" aria-hidden="true">
        <span className="team-header-year">Year</span>
        <span className="team-header-core">Core</span>
        <span className="team-header-crew">Crew</span>
      </div>
      <div className="team-blocks">
        {years.map((year) => {
          const open = openYear === year.year
          const height = open ? 56 * Math.max(year.core.length, year.crew.length) : 168
          const hiddenRows = !open
          return (
            <div
              key={year.year}
              className={`team-block ${open ? 'is-open' : 'is-collapsed'}`}
              style={{ height }}
              onClick={(e) => {
                if (!open) selectYear(year.year, e.currentTarget)
              }}
            >
              <div className="team-block-year">
                <button
                  type="button"
                  className="year-button"
                  aria-expanded={open}
                  aria-controls={`team-year-${year.year}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (!open) {
                      selectYear(year.year, e.currentTarget.closest('.team-block') as HTMLElement | null)
                    }
                  }}
                >
                  <span className="year-label" aria-hidden="true">
                    <span className="year-text">{year.year}</span>
                  </span>
                  <span className="sr-only">{year.year}</span>
                </button>
              </div>
              <div
                id={`team-year-${year.year}`}
                className="team-block-columns"
                role="region"
                aria-label={`${year.year} team`}
              >
                <div className="team-column team-column-core">
                  <LabelTag className="team-column-label">Core</LabelTag>
                  {year.core.slice(0, 3).map((member, i) => (
                    <MemberRow
                      key={`${member.name}-${i}`}
                      member={member}
                      open={open}
                      hidden={false}
                      index={i}
                    />
                  ))}
                  <div className="team-core-extra">
                    <div className="team-core-extra-inner">
                      {year.core.slice(3).map((member, i) => (
                        <MemberRow
                          key={`${member.name}-${i + 3}`}
                          member={member}
                          open={open}
                          hidden={!open}
                          index={i + 3}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="team-column team-column-crew">
                  <div className="team-column-clip">
                    <div className="team-column-inner">
                      <LabelTag className="team-column-label">Crew</LabelTag>
                      {year.crew.map((member, i) => (
                        <MemberRow
                          key={`${member.name}-${i}`}
                          member={member}
                          open={open}
                          hidden={hiddenRows && i >= 3}
                          index={i}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {showAllLink && (
        <div className="all-link-strip all-link-strip-members">
          <Link href="/team" className="all-link">
            All Members
          </Link>
        </div>
      )}
    </section>
  )
}
