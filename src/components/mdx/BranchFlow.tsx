import { parseProp, renderSup } from './helpers'

type Branch = { label: string; target: string }

export function BranchFlow({
  steps,
  branches,
}: {
  steps: string[] | string
  branches: Branch[] | string
}) {
  const stepList = parseProp<string[]>(steps)
  const branchList = parseProp<Branch[]>(branches)
  return (
    <div className="mdx-component">
      <div className="mdx-flow">
        {stepList.map((step, i) => (
          <div key={`${step}-${i}`}>
            <span>{renderSup(step)}</span>
          </div>
        ))}
      </div>
      <div
        className="mdx-grid"
        style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 24 }}
      >
        {branchList.map((branch, i) => (
          <div key={`${branch.label}-${i}`}>
            <span className="mdx-tag mdx-tag-d">{branch.label}</span>
            <h3>{branch.target}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}
