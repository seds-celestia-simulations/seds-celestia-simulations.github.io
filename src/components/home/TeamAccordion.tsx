'use client'

import { useState } from 'react'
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

  return (
    <section className={`team-section ${className ?? ''}`} aria-label="Team">
      <div className="team-heading">
        <PixelHeading
          as={headingAs}
          text="Team"
          letterSize={96}
          restSize={64}
          color="var(--blue)"
          block={{ left: 5, top: 0, width: 69, height: 81 }}
          textBox={{ left: 10, top: 0, width: 264, height: 104 }}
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
              onClick={() => {
                if (!open) setOpenYear(year.year)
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
                    if (!open) setOpenYear(year.year)
                  }}
                >
                  <span className="year-block" aria-hidden="true" />
                  <span className="year-text" aria-hidden="true">
                    {year.year}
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
                  {year.core.map((member, i) => (
                    <MemberRow
                      key={`${member.name}-${i}`}
                      member={member}
                      open={open}
                      hidden={hiddenRows && i >= 3}
                      index={i}
                    />
                  ))}
                </div>
                <div className="team-column team-column-crew">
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
