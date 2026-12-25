const GATES = 8

export function PerceptionTree() {
  return (
    <div>
      <svg viewBox="0 0 360 120" style={{ display: 'block', width: '100%', maxWidth: 360, height: 'auto' }} role="img" aria-label="Perception tree of 8 gates reducing to 1">
        {/* centre bit wire */}
        <line x1="186" y1="11" x2="186" y2="52" stroke="#ff3f00" strokeWidth="1" />
        <rect x="181" y="1" width="10" height="10" fill="#ff3f00" />
        <text x="186" y="30" textAnchor="middle" fill="#ffffff" fontFamily="var(--font-plex-mono), monospace" fontSize="12">C</text>
        {/* gates */}
        {Array.from({ length: GATES }, (_, i) => {
          const x = 16 + i * 44
          return (
            <g key={i}>
              <rect x={x} y={36} width={32} height={24} fill="#000000" stroke="#e6e8e6" strokeWidth={1} />
              <text x={x + 16} y={48} textAnchor="middle" fill="#ffffff" fontFamily="var(--font-plex-mono), monospace" fontSize={12}>{i + 1}</text>
            </g>
          )
        })}
        {/* reduction */}
        <text x="20" y="100" fill="#ffffff" fontFamily="var(--font-plex-mono), monospace" fontSize="12">8 → 4 → 2 → 1</text>
      </svg>
    </div>
  )
}
