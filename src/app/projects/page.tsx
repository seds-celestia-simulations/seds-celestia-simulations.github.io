import type { Metadata } from 'next'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { PixelHeading } from '@/components/layout/PixelHeading'
import { ProjectCard } from '@/components/home/ProjectCard'
import { getAllProjects } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Projects — SEDS Celestia Simulations',
  description: 'Projects built by SEDS Celestia Simulations.',
}

export default function ProjectsPage() {
  const projects = getAllProjects()
  return (
    <>
      <SiteNav />
      <main className="list-page page-content">
        <div className="list-heading">
          <PixelHeading
            as="h1"
            text="Projects"
            letterSize={96}
            restSize={64}
            color="var(--blue)"
            block={{ left: 13, top: 0, width: 61, height: 73 }}
            textBox={{ left: 19, top: 0, width: 476, height: 100 }}
            style={{ width: '100%', height: 100 }}
          />
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <ProjectCard
              key={p.slug}
              project={{
                slug: p.slug,
                title: p.frontmatter.title,
                description: p.frontmatter.description,
                accent: p.frontmatter.accent,
                cover: p.frontmatter.cover,
              }}
            />
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
