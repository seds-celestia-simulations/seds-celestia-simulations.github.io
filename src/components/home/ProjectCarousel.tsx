'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ProjectCard, type ProjectCardData } from './ProjectCard'

const SLIDE_MS = 700
const HOLD_MS = 4000

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [query])
  return matches
}

type Anim = { dir: 1 | -1; phase: 'start' | 'run' } | null

export function ProjectCarousel({ projects }: { projects: ProjectCardData[] }) {
  const count = projects.length
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const mobile = useMediaQuery('(max-width: 639px)')
  const [start, setStart] = useState(0)
  const [anim, setAnim] = useState<Anim>(null)
  const [paused, setPaused] = useState(false)
  const [locked, setLocked] = useState(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pointer = useRef({ x: 0, y: 0, down: false, dragged: false })
  const suppressClick = useRef(false)
  const animRef = useRef<Anim>(null)
  animRef.current = anim

  const visibleCount = mobile ? 1 : 2
  const canAnimate = count > visibleCount && !reduced
  const isPaused = paused || locked

  const advance = useCallback(
    (dir: 1 | -1) => {
      if (!canAnimate || animRef.current) return
      setAnim({ dir, phase: 'start' })
    },
    [canAnimate],
  )

  // Move from "start" to "run" phase on the next frame so the transition triggers.
  useEffect(() => {
    if (!anim || anim.phase !== 'start') return
    const id = requestAnimationFrame(() => {
      setAnim((a) => (a ? { ...a, phase: 'run' } : a))
    })
    return () => cancelAnimationFrame(id)
  }, [anim])

  // Commit the slide after its duration.
  useEffect(() => {
    if (!anim || anim.phase !== 'run') return
    const finish = () => {
      setStart((s) => (s + anim.dir + count) % count)
      setAnim(null)
    }
    const id = window.setTimeout(finish, SLIDE_MS + 40)
    return () => window.clearTimeout(id)
  }, [anim, count])

  // Autoplay: hold 4000ms, then slide over 700ms.
  useEffect(() => {
    if (!canAnimate || isPaused || anim) return
    if (typeof document !== 'undefined' && document.hidden) return
    timerRef.current = setTimeout(() => advance(1), HOLD_MS)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [canAnimate, isPaused, anim, advance, start])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && timerRef.current) clearTimeout(timerRef.current)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (reduced) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      advance(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      advance(-1)
    }
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (reduced) return
    if (e.pointerType === 'touch') setPaused(true)
    pointer.current = { x: e.clientX, y: e.clientY, down: true, dragged: false }
    suppressClick.current = false
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointer.current.down) return
    const dx = e.clientX - pointer.current.x
    const dy = e.clientY - pointer.current.y
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      pointer.current.dragged = true
    }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointer.current.down) return
    const dx = e.clientX - pointer.current.x
    const dy = e.clientY - pointer.current.y
    const wasDrag = pointer.current.dragged
    pointer.current.down = false
    if (wasDrag) {
      suppressClick.current = true
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        advance(dx < 0 ? 1 : -1)
      }
      setTimeout(() => {
        suppressClick.current = false
      }, 0)
    }
  }
  const onClickCapture = (e: React.MouseEvent) => {
    if (suppressClick.current) {
      e.preventDefault()
      e.stopPropagation()
      suppressClick.current = false
    }
  }

  // Sliding items: rotated originals plus one clone at the entering edge.
  const items = useMemo(() => {
    if (count === 0) return []
    const base = Array.from({ length: count }, (_, k) => ({
      project: projects[(start + k) % count],
      clone: false,
    }))
    if (!anim) return base
    if (anim.dir === 1) {
      return [...base, { project: projects[start], clone: true }]
    }
    const prev = projects[(start - 1 + count) % count]
    return [{ project: prev, clone: true }, ...base]
  }, [anim, count, projects, start])

  if (count === 0) return <div className="carousel-viewport" />

  if (reduced) {
    return (
      <div className="carousel-viewport carousel-reduced" aria-label="Projects">
        <div className="carousel-track carousel-track-static">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    )
  }

  const trackStyle: React.CSSProperties = { transition: undefined }
  if (anim) {
    const step = 'var(--step)'
    if (anim.dir === 1) {
      trackStyle.transform =
        anim.phase === 'run' ? `translateX(calc(-1 * ${step}))` : 'translateX(0)'
      trackStyle.transition =
        anim.phase === 'run'
          ? `transform ${SLIDE_MS}ms cubic-bezier(.65,0,.35,1)`
          : 'none'
    } else {
      trackStyle.transform =
        anim.phase === 'run' ? 'translateX(0)' : `translateX(calc(-1 * ${step}))`
      trackStyle.transition =
        anim.phase === 'run'
          ? `transform ${SLIDE_MS}ms cubic-bezier(.65,0,.35,1)`
          : 'none'
    }
  } else {
    trackStyle.transform = 'translateX(0)'
    trackStyle.transition = 'none'
  }

  return (
    <div
      ref={viewportRef}
      className="carousel-viewport"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false)
      }}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClickCapture={onClickCapture}
    >
      <div className="carousel-track" style={trackStyle}>
        {items.map((item, idx) => {
          const listPos = anim?.dir === -1 ? idx - 1 : idx
          const isClone = item.clone
          const isVisible = !isClone && listPos < visibleCount && listPos >= 0
          return (
            <div
              key={`${item.project.slug}-${idx}-${isClone ? 'clone' : 'real'}`}
              className="carousel-item"
              aria-hidden={isVisible ? undefined : true}
              inert={isVisible ? undefined : true}
              data-clone={isClone ? 'true' : undefined}
              data-visible={isVisible ? 'true' : undefined}
            >
              <ProjectCard project={item.project} tabIndex={isVisible ? undefined : -1} />
            </div>
          )
        })}
      </div>
      {canAnimate && !reduced ? (
        <button
          type="button"
          className="carousel-play-toggle"
          aria-label={locked ? 'Autoplay paused' : 'Pause autoplay'}
          aria-pressed={locked}
          disabled={locked}
          title={locked ? 'Autoplay paused' : 'Pause autoplay'}
          onClick={() => setLocked(true)}
        >
          <span aria-hidden="true">{locked ? '▶' : '⏸'}</span>
        </button>
      ) : null}
    </div>
  )
}
