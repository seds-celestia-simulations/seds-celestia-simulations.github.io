const KERNELS: { name: string; values: number[][] }[] = [
  {
    name: 'Identity',
    values: [
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ],
  },
  {
    name: 'Kx',
    values: [
      [-1, 0, 1],
      [-2, 0, 2],
      [-1, 0, 1],
    ],
  },
  {
    name: 'Ky',
    values: [
      [-1, -2, -1],
      [0, 0, 0],
      [1, 2, 1],
    ],
  },
]

function cellFill(v: number) {
  if (v < 0) return '#0e34a0'
  if (v > 0) return '#ff3f00'
  return '#000000'
}

export function SobelKernels() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, width: '100%' }}>
      {KERNELS.map((k) => (
        <div key={k.name} style={{ textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-plex-mono), monospace',
              fontSize: 11,
              color: '#ffffff',
              marginBottom: 4,
            }}
          >
            {k.name}
          </div>
          <svg viewBox="0 0 96 96" width="96" height="96" role="img" aria-label={`${k.name} kernel`}>
            {k.values.flatMap((row, r) =>
              row.map((v, c) => (
                <g key={`${r}-${c}`}>
                  <rect
                    x={c * 32 + 4}
                    y={r * 32 + 4}
                    width={24}
                    height={24}
                    fill={cellFill(v)}
                    stroke="#e6e8e6"
                    strokeWidth={1}
                  />
                  <text
                    x={c * 32 + 16}
                    y={r * 32 + 16}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#ffffff"
                    fontFamily="var(--font-plex-mono), monospace"
                    fontSize={11}
                  >
                    {v}
                  </text>
                </g>
              )),
            )}
          </svg>
        </div>
      ))}
    </div>
  )
}
