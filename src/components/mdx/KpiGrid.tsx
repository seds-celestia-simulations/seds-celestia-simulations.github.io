type Kpi = { label: string; value: string; hint?: string }

function parseItems(items: Kpi[] | string) {
  return typeof items === 'string' ? (JSON.parse(items) as Kpi[]) : items
}

export function KpiGrid({ items }: { items: Kpi[] | string }) {
  const list = parseItems(items)
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, width: '100%' }}>
      {list.map((k, i) => (
        <div key={i} style={{ border: '1px solid var(--fig-border)', padding: '8px 12px', minWidth: 140 }}>
          <div style={{ color: 'var(--fg)', fontSize: 14 }}>{k.label}</div>
          <div style={{ color: 'var(--fg)', fontWeight: 600 }}>{k.value}</div>
          {k.hint ? <div style={{ color: 'var(--fig-muted)', fontSize: 12 }}>{k.hint}</div> : null}
        </div>
      ))}
    </div>
  )
}
