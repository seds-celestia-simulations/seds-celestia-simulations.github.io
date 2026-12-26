import type { ReactNode } from 'react'
import { parseProp } from './helpers'

type Kpi = { label: string; value: string; hint?: string }

function Hint({ text }: { text?: string }) {
  if (!text) return null
  const parts: ReactNode[] = []
  const pattern = /([^\s_]+)_(\w+)/g
  let lastIndex = 0
  let key = 0
  let m: RegExpExecArray | null
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > lastIndex) parts.push(text.slice(lastIndex, m.index))
    parts.push(
      <span key={key++}>
        {m[1]}
        <sub>{m[2]}</sub>
      </span>,
    )
    lastIndex = pattern.lastIndex
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return <>{parts}</>
}

export function KpiGrid({ items }: { items: Kpi[] | string }) {
  const list = parseProp<Kpi[]>(items)
  return (
    <div className="mdx-component">
      <div className="mdx-grid mdx-kpi">
        {list.map((item, i) => (
          <div key={`${item.label}-${i}`}>
            <b>{item.value}</b>
            {item.label}
            {item.hint ? <small><Hint text={item.hint} /></small> : null}
          </div>
        ))}
      </div>
    </div>
  )
}
