import { Scrollable } from './Scrollable'
import { parseProp } from './helpers'

type SeqStep = { from: string; to: string; msg: string; note?: string }

export function SeqFlow({
  actors,
  steps,
}: {
  actors: string[] | string
  steps: SeqStep[] | string
}) {
  parseProp<string[]>(actors)
  const stepList = parseProp<SeqStep[]>(steps)
  return (
    <div className="mdx-component">
      <Scrollable className="mdx-scroll" hint="Scroll to see the full table →">
        <table>
          <tbody>
            <tr>
              <th>#</th>
              <th>From → to</th>
              <th>Message</th>
            </tr>
            {stepList.map((step, i) => (
              <tr key={i}>
                <td>{String(i + 1).padStart(2, '0')}</td>
                <td>
                  {step.from} → {step.to}
                </td>
                <td>
                  {step.msg}
                  {step.note ? (
                    <>
                      <br />
                      {step.note}
                    </>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Scrollable>
    </div>
  )
}
