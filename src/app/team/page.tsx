import type { Metadata } from 'next'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { TeamAccordion } from '@/components/home/TeamAccordion'
import { getAllTeamYears, getSiteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Team — SEDS Celestia Simulations',
  description: 'Members of SEDS Celestia Simulations.',
}

function defaultOpenYear(years: { year: number }[]) {
  const envDefault = Number(process.env.DEFAULT_OPEN_YEAR)
  if (Number.isInteger(envDefault) && envDefault > 0) return envDefault
  const site = getSiteConfig()
  return site.defaultOpenYear ?? years[0]?.year ?? 0
}

export default function TeamPage() {
  const years = getAllTeamYears()
  return (
    <>
      <SiteNav />
      <main className="list-page page-content team-page">
        <TeamAccordion
          years={years}
          defaultOpenYear={defaultOpenYear(years)}
          headingAs="h1"
          showAllLink={false}
        />
      </main>
      <SiteFooter />
    </>
  )
}
