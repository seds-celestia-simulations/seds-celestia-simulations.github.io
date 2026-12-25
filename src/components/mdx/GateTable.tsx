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
  '0', 'ab', 'a-ab', 'a', 'b-ab', 'b', 'a+b-2ab', 'a+b-ab',
  '1-(a+b-ab)', '1-(a+b-2ab)', '1-b', '1-b+ab', '1-a', '1-a+ab', '1-ab', '1',
]

export function GateTable() {
  return (
    <div style={{ overflowX: 'auto', border: '1px solid #e6e8e6' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 480 }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>k</th>
            <th style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>name</th>
            <th style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>outputs (00,01,10,11)</th>
            <th style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>g(a,b)</th>
          </tr>
        </thead>
        <tbody>
          {NAMES.map((name, i) => (
            <tr key={i}>
              <td style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>{i}</td>
              <td style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>{name}</td>
              <td style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>{OUTPUTS[i].join(', ')}</td>
              <td style={{ border: '1px solid #e6e8e6', padding: '4px 8px', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>{CONTINUOUS[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
