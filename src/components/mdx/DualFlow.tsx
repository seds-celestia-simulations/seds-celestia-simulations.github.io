import { parseProp, renderSup } from './helpers'

type Panel = { title: string; steps: string[] }

function PanelSteps({ steps }: { steps: string[] }) {
  return (
    <div className="mdx-flow mdx-flow-v">
      {steps.map((step, i) => (
        <div key={`${step}-${i}`}>
          <span>{renderSup(step)}</span>
        </div>
      ))}
    </div>
  )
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
  const leftPanel = parseProp<Panel>(left)
  const rightPanel = parseProp<Panel>(right)
  return (
    <div className="mdx-component">
      <div className="mdx-grid mdx-two">
        <div>
          <span className="mdx-tag">{leftPanel.title}</span>
          <br />
          <br />
          <PanelSteps steps={leftPanel.steps} />
        </div>
        <div>
          <span className="mdx-tag mdx-tag-o">{rightPanel.title}</span>
          <br />
          <br />
          <PanelSteps steps={rightPanel.steps} />
        </div>
      </div>
      {bridge ? <p className="mdx-cap">{bridge}</p> : null}
    </div>
  )
}
