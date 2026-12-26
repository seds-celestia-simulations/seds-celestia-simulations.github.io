'use client'

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

function useOverflow(ref: RefObject<HTMLElement | null>) {
  const [overflow, setOverflow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setOverflow(el.scrollWidth > el.clientWidth + 1)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [ref])
  return overflow
}

export function Scrollable({
  className,
  hint,
  children,
}: {
  className?: string
  hint: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const overflow = useOverflow(ref)
  return (
    <div className="scrollable">
      <div ref={ref} className={className}>
        {children}
      </div>
      {overflow ? <p className="scroll-hint">{hint}</p> : null}
    </div>
  )
}

export function ScrollablePre({
  hint = 'Scroll to see the full code →',
  children,
}: {
  hint?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLPreElement>(null)
  const overflow = useOverflow(ref)
  return (
    <div className="scrollable">
      <pre ref={ref}>{children}</pre>
      {overflow ? <p className="scroll-hint">{hint}</p> : null}
    </div>
  )
}
