import type { ProjectCardData } from './ProjectCard'
import { ProjectCarousel } from './ProjectCarousel'

export function Hero({ projects }: { projects: ProjectCardData[] }) {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-inner">
        <div className="hero-left">
          <h1 className="hero-title">
            <span>SEDS</span>
            <span>Celestia</span>
            <span>Simulations</span>
          </h1>
          <p className="hero-tagline">
            <span className="tagline-line">
              <span className="tagline-block tagline-orange">Simulations</span>,
            </span>
            <span className="tagline-line">
              a <span className="tagline-block tagline-student">student</span>
            </span>
            <span className="tagline-line">
              <span className="tagline-block tagline-wide">computational</span>
            </span>
            <span className="tagline-line">
              <span className="tagline-block tagline-wide">research team</span>
              <span className="tagline-period">.</span>
            </span>
          </p>
        </div>
        <div className="hero-carousel">
          <ProjectCarousel projects={projects} />
        </div>
      </div>
    </section>
  )
}
