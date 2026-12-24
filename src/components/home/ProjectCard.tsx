import type { CSSProperties } from 'react'
import Link from 'next/link'
import { PixelHeading } from '@/components/layout/PixelHeading'
import type { AccentColor } from '@/lib/schema'

export type ProjectCardData = {
  slug: string
  title: string
  description: string
  accent: AccentColor
  cover?: string
}

const accentVar: Record<AccentColor, string> = {
  orange: 'var(--orange)',
  blue: 'var(--blue)',
  green: 'var(--green)',
}

export function ProjectCard({
  project,
  className,
  tabIndex,
}: {
  project: ProjectCardData
  className?: string
  tabIndex?: number
}) {
  const blockLeft = project.title === 'DiffLogic' ? 17 : 16
  const blockTop = project.title === 'DiffLogic' ? 633 : 632
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`project-card ${className ?? ''}`}
      tabIndex={tabIndex}
    >
      <span className="project-card-art-clip">
        {project.cover ? (
          <img src={project.cover} alt={`${project.title} cover`} className="project-card-art" />
        ) : (
          <span
            className="project-card-art"
            style={{ background: accentVar[project.accent] }}
            aria-hidden="true"
          />
        )}
      </span>
      <PixelHeading
        as="h2"
        text={project.title}
        letterSize={64}
        restSize={48}
        color={accentVar[project.accent]}
        box={{ width: 42, height: 57 }}
        className="pixel-heading-card"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          '--title-left': `${blockLeft}px`,
          '--title-top': `${blockTop}px`,
        } as CSSProperties}
      />
      <span className="project-card-description">{project.description}</span>
    </Link>
  )
}
