import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import YAML from 'yaml'
import { PixelHeading } from './PixelHeading'

type SiteConfig = {
  defaultOpenYear?: number
  contact?: { email?: string }
  socials?: { label: string; href: string }[]
}

let cached: SiteConfig | null = null

export function getSiteConfig(): SiteConfig {
  if (!cached) {
    const raw = readFileSync(join(process.cwd(), 'content', 'site.yaml'), 'utf8')
    cached = YAML.parse(raw) as SiteConfig
  }
  return cached
}

export function SiteFooter() {
  const site = getSiteConfig()
  const email = site.contact?.email ?? 'sedscelestiasimulations@gmail.com'
  const socials = site.socials ?? []
  return (
    <footer id="find-us" className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-heading">
          <PixelHeading
            as="h2"
            text="Find us"
            letterSize={96}
            restSize={64}
            color="var(--green)"
            block={{ left: 12, top: 17, width: 52, height: 72 }}
            textBox={{ left: 20, top: 0, width: 400, height: 96 }}
            style={{ width: '100%', height: 96 }}
          />
        </div>
        <div className="site-footer-line">
          <a href={`mailto:${email}`}>{email}</a>
          <span className="site-footer-gap" aria-hidden="true" />
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="site-footer-social"
              {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
