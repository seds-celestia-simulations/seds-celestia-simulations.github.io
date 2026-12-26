import { Scrollable } from './Scrollable'
export function DataTable({
  columns,
  rows,
}: {
  columns: string[] | string
  rows: (string | number)[][] | string
}) {
  const columnList = typeof columns === 'string' ? (JSON.parse(columns) as string[]) : columns
  const rowList =
    typeof rows === 'string' ? (JSON.parse(rows) as (string | number)[][]) : rows
  return (
    <div className="mdx-component">
      <Scrollable className="mdx-scroll" hint="Scroll to see the full table →">
        <table>
          <tbody>
            <tr>
              {columnList.map((column, i) => (
                <th key={`${column}-${i}`}>{column}</th>
              ))}
            </tr>
            {rowList.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Scrollable>
    </div>
  )
}
