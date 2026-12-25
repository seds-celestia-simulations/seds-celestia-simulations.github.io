type SeqStep = { from: string; to: string; msg: string; note?: string }
function parse<T>(value: T | string): T {
  return typeof value === 'string' ? (JSON.parse(value) as T) : value
}

export function SeqFlow({
  actors,
  steps,
}: {
  actors: string[] | string
  steps: SeqStep[] | string
}) {
  const actorList = parse<string[]>(actors)
  const stepList = parse<SeqStep[]>(steps)
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 4 }}>
        {actorList.map((a, i) => (
          <span key={`${a}-${i}`} style={{ border: '1px solid var(--fig-border)', padding: '2px 8px', color: 'var(--fg)' }}>{a}</span>
        ))}
      </div>
      <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--fg)' }}>
        {stepList.map((s, i) => (
          <li key={i}>{s.msg}{s.note ? ` — ${s.note}` : ''}</li>
        ))}
      </ol>
    </div>
  )
}
