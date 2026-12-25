import { parseProp } from './helpers'

type Stage = { label: string; description?: string }
type Intro = { label: string; title?: string; description?: string }
type Track = { name: string; stages: Stage[] }

export function InductionRoadmap({
  intro,
  tracks,
}: {
  intro: Intro | string
  tracks: Track[] | string
}) {
  const start = parseProp<Intro>(intro)
  const trackList = parseProp<Track[]>(tracks)
  return (
    <div className="mdx-component">
      <div className="mdx-grid">
        <div>
          <span className="mdx-tag mdx-tag-g">{start.label}</span>
          <h3>{start.title ?? start.description}</h3>
          {start.title && start.description ? <p>{start.description}</p> : null}
        </div>
      </div>
      <p style={{ textAlign: 'center' }}>↓</p>
      <div className="mdx-grid mdx-two">
        {trackList.map((track, i) => (
          <div key={`${track.name}-${i}`}>
            <span className={`mdx-tag${i === 0 ? '' : ' mdx-tag-o'}`}>{track.name}</span>
            <ul>
              {track.stages.map((stage, stageIndex) => (
                <li key={`${stage.label}-${stageIndex}`}>
                  {stage.label}
                  {stage.description ? `: ${stage.description}` : ''}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
