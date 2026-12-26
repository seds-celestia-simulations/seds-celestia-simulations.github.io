'use client'

import { useRef, useState } from 'react'
import { RolePill } from './RolePill'
import { Mail, Github, Linkedin, ExternalLink } from '@/components/icons'
import type { TeamMember } from '@/lib/schema'

type Props = {
  member: TeamMember
  open: boolean
  hidden: boolean
  index: number
}

export function MemberRow({ member, open, hidden, index }: Props) {
  const [trayOpen, setTrayOpen] = useState(false)
  const [pillFaded, setPillFaded] = useState(false)
  const rowRef = useRef<HTMLDivElement>(null)
  const pillWrapRef = useRef<HTMLSpanElement>(null)

  const hasLinks = Boolean(member.email || member.github || member.linkedin || member.website)
  const collapsedOpacity = hidden ? 0 : index < 3 ? [1, 0.55, 0.25][index] : 0
  const opacity = open ? 1 : collapsedOpacity

  const checkOverlap = () => {
    if (!hasLinks || !member.role) return
    const row = rowRef.current
    const pill = pillWrapRef.current
    if (!row || !pill) return
    if (typeof window !== 'undefined' && window.innerWidth <= 639) {
      setPillFaded(false)
      return
    }
    const rowRect = row.getBoundingClientRect()
    const pillRect = pill.getBoundingClientRect()
    const trayLeft = rowRect.right - 278
    setPillFaded(pillRect.right > trayLeft)
  }

  const onActivate = () => {
    if (open) checkOverlap()
  }
  const onDeactivate = () => {
    setPillFaded(false)
  }

  const label = member.role ? `${member.name}, ${member.role}` : member.name

  return (
    <div
      ref={rowRef}
      className={`member-row ${trayOpen ? 'tray-open' : ''}`}
      style={{ opacity }}
      aria-hidden={hidden ? true : undefined}
      inert={hidden ? true : undefined}
      onMouseEnter={onActivate}
      onMouseLeave={() => {
        onDeactivate()
      }}
      onFocus={onActivate}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          onDeactivate()
        }
      }}
    >
      {hasLinks ? (
        <button
          type="button"
          className="member-identity"
          title={label}
          aria-label={label}
          onClick={() => {
            if (open) setTrayOpen((v) => !v)
          }}
        >
          <span ref={pillWrapRef} className="member-name-pill-wrap">
            <span className="member-name">{member.name}</span>
            {member.role && (
              <>
                <span className="sr-only">, </span>
                <span className={pillFaded ? 'role-pill-wrap pill-faded' : 'role-pill-wrap'}>
                  <RolePill role={member.role} />
                </span>
              </>
            )}
          </span>
        </button>
      ) : (
        <span className="member-identity" title={label}>
          <span className="sr-only">{label}</span>
          <span ref={pillWrapRef} className="member-name-pill-wrap" aria-hidden="true">
            <span className="member-name">{member.name}</span>
            {member.role && (
              <span className={pillFaded ? 'role-pill-wrap pill-faded' : 'role-pill-wrap'}>
                <RolePill role={member.role} />
              </span>
            )}
          </span>
        </span>
      )}
      {hasLinks && (
        <span className="member-tray" aria-label={`Links for ${member.name}`}>
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="member-tray-link tray-mail"
              aria-label={`Email ${member.name}`}
              title="Email"
            >
              <Mail size={32} />
            </a>
          )}
          {member.github && (
            <a
              href={member.github}
              className="member-tray-link tray-github"
              aria-label={`${member.name} on GitHub`}
              title="GitHub"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={27} />
            </a>
          )}
          {member.linkedin && (
            <a
              href={member.linkedin}
              className="member-tray-link tray-linkedin"
              aria-label={`${member.name} on LinkedIn`}
              title="LinkedIn"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin size={27} />
            </a>
          )}
          {member.website && (
            <a
              href={member.website}
              className="member-tray-link tray-external"
              aria-label={`${member.name} website`}
              title="Website"
              target="_blank"
              rel="noreferrer noopener"
            >
              <ExternalLink size={27} />
            </a>
          )}
        </span>
      )}
    </div>
  )
}
