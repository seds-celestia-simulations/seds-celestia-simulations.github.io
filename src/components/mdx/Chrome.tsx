import type { ReactNode } from 'react'

export function Intro({ children }: { children?: ReactNode }) {
  return <div className="mdx-intro">{children}</div>
}

export function PullQuote({ children }: { children?: ReactNode }) {
  return <blockquote className="mdx-pullquote">{children}</blockquote>
}

export function Reference({ children }: { children?: ReactNode }) {
  return <aside className="mdx-reference">{children}</aside>
}

export function Equation({ children }: { children?: ReactNode }) {
  return <div className="mdx-equation">{children}</div>
}

export function Figure({
  caption,
  children,
}: {
  caption?: string
  children?: ReactNode
}) {
  return (
    <figure className="mdx-figure">
      {children}
      {caption ? <figcaption className="mdx-figure-caption">{caption}</figcaption> : null}
    </figure>
  )
}
