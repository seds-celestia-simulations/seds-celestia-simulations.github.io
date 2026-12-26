const LABELS = ['F', 'AND', 'XOR', 'OR', 'NAND']
const START = [0.2, 0.22, 0.18, 0.2, 0.2]
const END = [0.02, 0.03, 0.9, 0.03, 0.02]

function Bars({ title, values }: { title: string; values: number[] }) {
  return (
    <div>
      {title}
      <svg viewBox="0 0 320 170">
        {values.map((height, i) => (
          <g key={i}>
            <rect
              x={12 + i * 62}
              y={140 - height * 120}
              width="44"
              height={height * 120}
              fill={i === 2 && height > 0.5 ? '#ff3f00' : '#0e34a0'}
            />
            <text x={34 + i * 62} y="160" textAnchor="middle">
              {LABELS[i]}
            </text>
          </g>
        ))}
        <path d="M0 140H320" stroke="#e6e8e6" />
      </svg>
    </div>
  )
}

export function GateBars() {
  return (
    <div className="mdx-component">
      <div className="mdx-grid mdx-two">
        <Bars title="start" values={START} />
        <Bars title="end" values={END} />
      </div>
    </div>
  )
}
