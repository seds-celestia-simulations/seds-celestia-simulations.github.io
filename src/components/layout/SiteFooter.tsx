import { PixelHeading } from './PixelHeading'
import { getSiteConfig } from '@/lib/content'

export function SiteFooter() {
  const site = getSiteConfig()
  const email = site.contact.email ?? 'sedscelestiasimulations@gmail.com'
  const socials = (site.socials ?? []).filter((s) => s && s.href && s.href !== '#')
  const at = email.lastIndexOf('@')
  const emailParts =
    at > 0 && at < email.length - 1
      ? [email.slice(0, at + 1), email.slice(at + 1)]
      : [email]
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
            box={{ width: 52, height: 72 }}
            className="pixel-heading-footer"
            style={{ width: '100%', height: 96 }}
          />
        </div>
        <div className="site-footer-line">
          <a className="site-footer-email" href={`mailto:${email}`}>
            {emailParts.map((part, i) => (
              <span className="site-footer-email-part" key={i}>
                {part}
              </span>
            ))}
          </a>
          {socials.length > 0 && (
            <div className="site-footer-socials">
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
          )}
        </div>
      </div>
    </footer>
  )
}
