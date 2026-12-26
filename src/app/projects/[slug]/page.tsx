import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllProjects, getProjectBySlug } from '@/lib/content'
import { extractHeadings, renderMdx } from '@/lib/mdx'
import { mdxComponents } from '@/components/mdx'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { ArticleShell } from '@/components/article/ArticleShell'
import { HeroArt } from '@/components/mdx/HeroArt'
import type { RelatedItem } from '@/components/article/RelatedRail'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: `${project.frontmatter.title} — SEDS Celestia Simulations`,
    description: project.frontmatter.description,
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const fm = project.frontmatter
  const headings = extractHeadings(project.content)
  const body = await renderMdx(
    project.content,
    mdxComponents,
    `content/projects/${project.slug}.mdx`,
  )

  const related: RelatedItem[] = getAllProjects()
    .filter((p) => p.slug !== slug)
    .slice(0, 2)
    .map((p) => ({
      slug: p.slug,
      title: p.frontmatter.title,
      tag: 'Project',
      color: p.frontmatter.accent,
      href: `/projects/${p.slug}`,
    }))

  const hero = fm.cover ? (
    <HeroArt cover={fm.cover} alt={`${fm.title} cover`} accent={fm.accent} />
  ) : (
    <HeroArt accent={fm.accent} />
  )

  return (
    <>
      <SiteNav />
      <ArticleShell
        title={fm.title}
        headings={headings}
        meta={{ people: fm.people }}
        related={related}
        relatedLabel="Related projects"
        hero={hero}
      >
        {body}
      </ArticleShell>
      <SiteFooter />
    </>
  )
}
