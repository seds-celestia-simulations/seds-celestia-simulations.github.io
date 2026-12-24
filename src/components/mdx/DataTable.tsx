export function DataTable({
  columns,
  rows,
}: {
  columns: string[]
  rows: (string | number)[][]
}) {
  return (
    <div className="mdx-data-table" style={{ width: 720, maxWidth: '100%' }}>
      <table>
        <colgroup>
          {columns.map((_, i) => {
            const widths = [85, 364, 133, 138]
            return <col key={i} style={{ width: widths[i] ?? 'auto' }} />
          })}
        </colgroup>
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} className={i === 0 ? 'cell-first' : undefined}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`${c === 0 ? 'cell-first' : ''} ${
                    c === 1 ? 'cell-text' : c === 2 ? 'cell-value' : 'cell-mono'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
