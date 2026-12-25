import type { ReactNode } from 'react'

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside style={{ border: '1px solid var(--fig-border)', padding: '8px 12px' }}>
      <h3 style={{ margin: 0, color: 'var(--fg)' }}>{title}</h3>
      <div style={{ color: 'var(--fg)' }}>{children}</div>
    </aside>
  )
}
