import { Scrollable } from './Scrollable'
const NAMES = [
  'FALSE', 'AND', 'a AND NOT b', 'a', 'NOT a AND b', 'b', 'XOR', 'OR',
  'NOR', 'XNOR', 'NOT b', 'a OR NOT b', 'NOT a', 'NOT a OR b', 'NAND', 'TRUE',
]

const OUTPUTS: number[][] = [
  [0, 0, 0, 0],
  [0, 0, 0, 1],
  [0, 0, 1, 0],
  [0, 0, 1, 1],
  [0, 1, 0, 0],
  [0, 1, 0, 1],
  [0, 1, 1, 0],
  [0, 1, 1, 1],
  [1, 0, 0, 0],
  [1, 0, 0, 1],
  [1, 0, 1, 0],
  [1, 0, 1, 1],
  [1, 1, 0, 0],
  [1, 1, 0, 1],
  [1, 1, 1, 0],
  [1, 1, 1, 1],
]

const CONTINUOUS = [
  '0', 'ab', 'a−ab', 'a', 'b−ab', 'b', 'a+b−2ab', 'a+b−ab',
  '1−(a+b−ab)', '1−(a+b−2ab)', '1−b', '1−b+ab', '1−a', '1−a+ab', '1−ab', '1',
]

export function GateTable() {
  return (
    <div className="mdx-component">
      <Scrollable className="mdx-scroll" hint="Scroll to see the full table →">
        <table>
          <tbody>
            <tr>
              <th>k</th>
              <th>Name</th>
              <th>00</th>
              <th>01</th>
              <th>10</th>
              <th>11</th>
              <th>g(a,b)</th>
            </tr>
            {NAMES.map((name, i) => (
              <tr key={i}>
                <td>{i}</td>
                <td>{name}</td>
                {OUTPUTS[i].map((out, j) => (
                  <td key={j}>{out}</td>
                ))}
                <td>{CONTINUOUS[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Scrollable>
    </div>
  )
}
