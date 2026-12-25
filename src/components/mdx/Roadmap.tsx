type RoadmapItem = { phase: string; status: 'done' | 'active' | 'next' | 'later'; title: string; items: string[] }
const statusLabel: Record<RoadmapItem['status'], string> = { done: 'Done', active: 'Active', next: 'Next', later: 'Later' }

function parseItems(items: RoadmapItem[] | string) {
  return typeof items === 'string' ? (JSON.parse(items) as RoadmapItem[]) : items
}

export function Roadmap({ items }: { items: RoadmapItem[] | string }) {
  const list = parseItems(items)
  return (
    <div>
      {list.map((phase) => (
        <section key={phase.phase} style={{ border: '1px solid var(--fig-border)', marginBottom: 8, padding: '8px 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--fg)' }}>
            <span>{phase.phase.replace(/^\d+\s*\/\/\s*/, '')}</span>
            <span>{statusLabel[phase.status]}</span>
          </div>
          <h3 style={{ margin: '4px 0', color: 'var(--fg)' }}>{phase.title}</h3>
          <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--fg)' }}>
            {phase.items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </section>
      ))}
    </div>
  )
}
