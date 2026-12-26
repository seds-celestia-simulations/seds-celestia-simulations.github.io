import type { ReactNode } from 'react'

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mdx-component">
      <div className="mdx-note">
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  )
}
