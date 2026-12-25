type Stage = { label: string; description?: string }
type Track = { name: string; stages: Stage[] }
function parse<T>(value: T | string): T {
  return typeof value === 'string' ? (JSON.parse(value) as T) : value
}

export function InductionRoadmap({
  intro,
  tracks,
}: {
  intro: Stage | string
  tracks: Track[] | string
}) {
  const start = parse<Stage>(intro)
  const laneList = parse<Track[]>(tracks)
  return (
    <div>
      <div style={{ border: '1px solid var(--fig-border)', padding: '8px 12px', display: 'inline-block' }}>
        <strong>{start.label}</strong>
        {start.description ? <div>{start.description}</div> : null}
      </div>
      <div style={{ color: 'var(--fg)', padding: '0 8px' }}>↓</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {laneList.map((track) => (
          <div key={track.name} style={{ border: '1px solid var(--fig-border)', padding: '8px 12px' }}>
            <strong>{track.name}</strong>
            <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--fg)' }}>
              {track.stages.map((s) => <li key={s.label}>{s.label} — {s.description}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
