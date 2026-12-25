const CELLS = [
  { t: 'low', h: 'low', color: '#e6e8e6', text: '#000000' },
  { t: 'high', h: 'low', color: '#ff3f00', text: '#ffffff' },
  { t: 'low', h: 'high', color: '#1a936f', text: '#ffffff' },
  { t: 'high', h: 'high', color: '#0e34a0', text: '#ffffff' },
]

export function BiomeGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', width: '100%' }}>
      {CELLS.map((c, i) => (
        <div
          key={i}
          style={{
            aspectRatio: '1 / 1',
            background: c.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: c.text,
            fontFamily: 'var(--font-plex-mono), monospace',
            fontSize: 11,
            border: '1px solid #e6e8e6',
          }}
        >
          {c.t.toUpperCase()} T / {c.h.toUpperCase()} H
        </div>
      ))}
    </div>
  )
}
