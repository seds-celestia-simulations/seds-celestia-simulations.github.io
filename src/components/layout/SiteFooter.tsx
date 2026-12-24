import { PixelHeading } from './PixelHeading'
import { getSiteConfig } from '@/lib/content'

export function SiteFooter() {
  const site = getSiteConfig()
  const email = site.contact.email ?? 'sedscelestiasimulations@gmail.com'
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
