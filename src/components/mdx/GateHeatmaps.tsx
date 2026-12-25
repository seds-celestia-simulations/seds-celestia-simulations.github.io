const SIZE = 32

type Fn = (x: number, y: number) => number

const AND: Fn = (x, y) => x * y
const OR: Fn = (x, y) => x + y - x * y
const XOR: Fn = (x, y) => x + y - 2 * x * y

function cellColor(v: number) {
  if (v < 0.5) return '#0e34a0'
  if (v > 0.5) return '#ff3f00'
  return '#000000'
}

function Heatmap({ title, fn }: { title: string; fn: Fn }) {
  const cells = []
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const x = (c + 0.5) / SIZE
      const y = (r + 0.5) / SIZE
      cells.push(<rect key={`${r}-${c}`} x={c * 12} y={r * 12} width={12} height={12} fill={cellColor(fn(x, y))} />)
    }
  }
  return (
    <div style={{ flex: '1 1 200px', minWidth: 0 }}>
      <div style={{ color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11, marginBottom: 4 }}>{title}</div>
      <svg viewBox={`0 0 ${SIZE * 12} ${SIZE * 12}`} width="100%" role="img" aria-label={`${title} heatmap`}>
        {cells}
      </svg>
    </div>
  )
}

export function GateHeatmaps() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <Heatmap title="AND (ab)" fn={AND} />
      <Heatmap title="OR (a+b-ab)" fn={OR} />
      <Heatmap title="XOR (a+b-2ab)" fn={XOR} />
      <div style={{ width: '100%' }}>
        <div style={{ color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11, marginBottom: 4 }}>Legend</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>0: <span style={{ display: 'inline-block', width: 10, height: 10, background: '#0e34a0', border: '1px solid #e6e8e6' }} /></span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>0.5: <span style={{ display: 'inline-block', width: 10, height: 10, background: '#000000', border: '1px solid #e6e8e6' }} /></span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ffffff', fontFamily: 'var(--font-plex-mono), monospace', fontSize: 11 }}>1: <span style={{ display: 'inline-block', width: 10, height: 10, background: '#ff3f00', border: '1px solid #e6e8e6' }} /></span>
        </div>
      </div>
    </div>
  )
}
