import { parseProp, renderSup } from './helpers'

function FlowSteps({ steps }: { steps: string[] | string }) {
  const list = parseProp<string[]>(steps)
  return (
    <div className="mdx-flow">
      {list.map((step, i) => (
        <div key={`${step}-${i}`}>
          <span>{renderSup(step)}</span>
        </div>
      ))}
    </div>
  )
}

export function Pipeline({
  steps,
  caption,
}: {
  steps: string[] | string
  caption?: string
}) {
  return (
    <div className="mdx-component">
      <FlowSteps steps={steps} />
      {caption ? <p className="mdx-cap">{caption}</p> : null}
    </div>
  )
}

export const FlowStrip = Pipeline
