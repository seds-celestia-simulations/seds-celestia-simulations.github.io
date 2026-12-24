import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { Hero } from '@/components/home/Hero'
import { RecentPostsHome } from '@/components/home/RecentPosts'
import { TeamAccordion } from '@/components/home/TeamAccordion'
import { getAllPosts, getAllProjects, getAllTeamYears, getSiteConfig } from '@/lib/content'
import Link from 'next/link'

export default function HomePage() {
  const posts = getAllPosts().slice(0, 6)
  const projects = getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    description: p.frontmatter.description,
    accent: p.frontmatter.accent,
    cover: p.frontmatter.cover,
  }))
  const years = getAllTeamYears()
  const site = getSiteConfig()
  const envDefault = Number(process.env.DEFAULT_OPEN_YEAR)
  const defaultOpenYear =
    Number.isInteger(envDefault) && envDefault > 0
      ? envDefault
      : site.defaultOpenYear ?? years[0]?.year ?? 0

  return (
    <>
      <SiteNav />
      <main>
        <Hero projects={projects} />
        <div className="page-content">
          <div className="all-link-strip all-link-strip-projects">
            <Link href="/projects" className="all-link">
              All Projects
            </Link>
          </div>
          <RecentPostsHome max={6} />
          <div className="team-home-wrap">
            <TeamAccordion years={years} defaultOpenYear={defaultOpenYear} />
          </div>
          <div className="team-bottom-gap" aria-hidden="true" />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
