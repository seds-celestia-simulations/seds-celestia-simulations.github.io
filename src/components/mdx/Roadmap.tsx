import { parseProp } from './helpers'

type RoadmapItem = { phase: string; status: 'done' | 'active' | 'next' | 'later'; title: string; items: string[] }

const statusClass: Record<RoadmapItem['status'], string> = {
  done: 'mdx-tag-g',
  active: 'mdx-tag-g',
  next: 'mdx-tag-o',
  later: 'mdx-tag-d',
}

export function Roadmap({ items }: { items: RoadmapItem[] | string }) {
  const list = parseProp<RoadmapItem[]>(items)
  return (
    <div className="mdx-component">
      <div
        className="mdx-grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}
      >
        {list.map((phase, i) => (
          <div key={`${phase.phase}-${i}`}>
            <span className={`mdx-tag ${statusClass[phase.status] ?? 'mdx-tag-d'}`}>
              {phase.phase.replace(/^\d+\s*\/\/\s*/, '')}
            </span>
            <h3>{phase.title}</h3>
            <ul>
              {phase.items.map((item, itemIndex) => (
                <li key={`${item}-${itemIndex}`}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
