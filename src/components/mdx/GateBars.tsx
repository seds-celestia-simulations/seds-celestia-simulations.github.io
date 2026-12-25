const LABELS = ['F', 'AND', 'XOR', 'OR', 'NAND']
const START = [0.2, 0.2, 0.2, 0.2, 0.2]
const END = [0.05, 0.05, 0.8, 0.05, 0.05]

function BarChart({ values, caption }: { values: number[]; caption: string }) {
  return (
    <div style={{ flex: '1 1 200px', minWidth: 200 }}>
      <div style={{ color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11, marginBottom: 4 }}>{caption}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 80 }}>
        {values.map((v, i) => (
          <div key={i} style={{ flex: 1, height: `${v * 100}%`, background: '#ffffff', minHeight: 2 }} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 4 }}>
        {LABELS.map((l, i) => (
          <span key={l} style={{ flex: 1, textAlign: 'center', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>{l}</span>
        ))}
      </div>
    </div>
  )
}

export function GateBars() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <BarChart values={START} caption="start" />
      <BarChart values={END} caption="end" />
      <div style={{ width: '100%', color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>Illustrative.</div>
    </div>
  )
}
