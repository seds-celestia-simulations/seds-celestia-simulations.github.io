type Panel = { title: string; steps: string[] }
function parse<T>(value: T | string): T {
  return typeof value === 'string' ? (JSON.parse(value) as T) : value
}

export function DualFlow({
  left,
  right,
  bridge,
}: {
  left: Panel | string
  right: Panel | string
  bridge?: string
}) {
  const panels = [parse<Panel>(left), parse<Panel>(right)]
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {panels.map((panel) => (
          <div key={panel.title} style={{ flex: 1, minWidth: 200, border: '1px solid var(--fig-border)', padding: '8px 12px' }}>
            <h3 style={{ margin: 0, color: 'var(--fg)' }}>{panel.title}</h3>
            <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--fg)' }}>
              {panel.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
        ))}
      </div>
      {bridge ? <p style={{ color: 'var(--fg)' }}>{bridge}</p> : null}
    </div>
  )
}
