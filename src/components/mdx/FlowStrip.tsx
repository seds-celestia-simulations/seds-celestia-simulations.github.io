function parse<T>(value: T | string): T {
  return typeof value === 'string' ? (JSON.parse(value) as T) : value
}

export function FlowStrip({ steps }: { steps: string[] | string }) {
  const list = parse<string[]>(steps)
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {list.map((s, i) => (
        <div key={`${s}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {i > 0 ? <span style={{ color: 'var(--fg)' }}>→</span> : null}
          <div style={{ border: '1px solid var(--fig-border)', padding: '4px 8px', color: 'var(--fg)' }}>{s}</div>
        </div>
      ))}
    </div>
  )
}
