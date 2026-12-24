export function CumulativeChart({ values = [0, 62, 89, 100] }: { values?: number[] }) {
  const xs = [113.5, 293.5, 473.5, 653.5]
  const vals = values.slice(0, 4)
  const points = vals.map((v, i) => ({
    x: xs[i],
    y: 185 - v * 1.13,
    v,
  }))
  const linePoints = points.map((p) => `${p.x},${p.y}`).join(' ')
  const areaD = points.length
    ? `M ${points[0].x} 185 L ${points.map((p) => `${p.x} ${p.y}`).join(' L ')} L ${
        points[points.length - 1].x
      } 185 Z`
    : ''

  return (
    <div className="fig-frame fig-cumulative" style={{ width: 720, maxWidth: '100%' }}>
      <svg
        viewBox="0 0 720 245"
        width="100%"
        role="img"
        aria-label="Cumulative score chart"
        style={{ display: 'block' }}
      >
        <rect x="0.4" y="0.4" width="719.2" height="244.2" fill="var(--fig-bg)" stroke="var(--fig-border)" strokeWidth="0.8" />
        <text
          x="20"
          y="20"
          fill="#ffffff"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="10.4"
        >
          FIG. 02  /  CUMULATIVE SCORE
        </text>
        <text
          x="700"
          y="20"
          textAnchor="end"
          fill="var(--fig-muted)"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="9.6"
        >
          ILLUSTRATIVE DATA
        </text>

        {[72, 100, 128, 157].map((y) => (
          <line
            key={y}
            x1="88"
            y1={y}
            x2="676"
            y2={y}
            stroke="#293244"
            strokeWidth="0.8"
          />
        ))}
        <line x1="88" y1="185" x2="676" y2="185" stroke="#566173" strokeWidth="0.8" />

        <g
          fill="var(--fig-muted)"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="9.6"
          textAnchor="end"
        >
          {[
            ['100%', 72],
            ['75%', 100],
            ['50%', 128],
            ['25%', 157],
            ['0%', 185],
          ].map(([label, y]) => (
            <text key={String(label)} x="35" y={Number(y)} dominantBaseline="middle">
              {label}
            </text>
          ))}
        </g>

        {areaD && <path d={areaD} fill="#182747" />}
        <polyline
          points={linePoints}
          fill="none"
          stroke="#8aa7ff"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="7"
            fill="var(--fig-bg)"
            stroke="#a9beff"
            strokeWidth="1.6"
          />
        ))}

        <g
          fill="#c9d6ff"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="9.6"
          textAnchor="middle"
        >
          {points.map((p, i) => (
            <text key={i} x={p.x} y={Math.max(40, p.y - 12)}>
              {p.v}%
            </text>
          ))}
        </g>

        <g
          fill="var(--fig-muted-blue)"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="9.6"
          textAnchor="middle"
        >
          {points.map((p, i) => (
            <text key={i} x={p.x} y="193">
              {i}
            </text>
          ))}
        </g>
        <text
          x="382"
          y="210"
          textAnchor="middle"
          fill="var(--fig-muted-blue)"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="8.8"
        >
          FEATURES INCLUDED
        </text>
      </svg>
    </div>
  )
}
