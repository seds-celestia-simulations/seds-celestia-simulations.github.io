import { parseProp } from './helpers'

type Kpi = { label: string; value: string; hint?: string }

export function KpiGrid({ items }: { items: Kpi[] | string }) {
  const list = parseProp<Kpi[]>(items)
  return (
    <div className="mdx-component">
      <div className="mdx-grid mdx-kpi">
        {list.map((item, i) => (
          <div key={`${item.label}-${i}`}>
            <b>{item.value}</b>
            {item.label}
            {item.hint ? <small>{item.hint}</small> : null}
          </div>
        ))}
      </div>
    </div>
  )
}
