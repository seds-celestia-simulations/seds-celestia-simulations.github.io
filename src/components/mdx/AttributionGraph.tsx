type GraphFeature = { name: string; value: number }

export type AttributionGraphProps = {
  inputs?: string[]
  features?: GraphFeature[]
  output?: { name: string; value: number }
}

const NODE_Y = [112, 181, 250]
const FEATURE_STROKE = [2.49, 1.77, 1.21]

function signed(v: number) {
  return `${v >= 0 ? '+' : ''}${v.toFixed(2)}`
}


export function AttributionGraph({
  inputs = ['Grass', 'is', '…'],
  features = [
    { name: 'Plant context', value: 0.62 },
    { name: 'Color relation', value: 0.27 },
    { name: 'Completion cue', value: 0.11 },
  ],
  output = { name: 'green', value: 1 },
}: AttributionGraphProps) {
  return (
    <div className="fig-frame fig-attribution" style={{ width: 720, maxWidth: '100%' }}>
      <svg
        viewBox="0 0 720 378"
        width="100%"
        role="img"
        aria-label="Attribution graph showing input tokens, active features, and an output"
        style={{ display: 'block' }}
      >
        <rect x="0.4" y="0.4" width="719.2" height="377.2" fill="var(--fig-bg)" stroke="var(--fig-border)" strokeWidth="0.8" />
        <text
          x="20"
          y="20"
          fill="#ffffff"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="10.4"
        >
          FIG. 01  /  ATTRIBUTION GRAPH
        </text>
        <text
          x="700"
          y="20"
          textAnchor="end"
          fill="#a9b3c8"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="9.6"
        >
          WORKED EXAMPLE
        </text>
        <line x1="20" y1="50" x2="700" y2="50" stroke="var(--fig-rule)" strokeWidth="1" />
        <line x1="20" y1="328" x2="700" y2="328" stroke="var(--fig-rule)" strokeWidth="1" />

        <g
          fill="#a9b3c8"
          fontFamily="var(--font-plex-mono), monospace"
          fontWeight="500"
          fontSize="9.6"
        >
          <text x="20" y="68">01  INPUT TOKENS</text>
          <text x="264" y="68">02  ACTIVE FEATURES</text>
          <text x="552" y="68">03  OUTPUT</text>
        </g>

        {features.slice(0, 3).map((f, i) => {
          const y = NODE_Y[i]
          const fromY = y + 22
          const toY = [192, 203, 216][i]
          return (
            <path
              key={`edge-${i}`}
              d={
                i === 1
                  ? `M 422 ${fromY} L 551 ${toY}`
                  : `M 422 ${fromY} C 486.5 ${fromY}, 486.5 ${toY}, 551 ${toY}`
              }
              fill="none"
              stroke="var(--fig-edge-pos)"
              strokeWidth={FEATURE_STROKE[i]}
              strokeLinecap="butt"
            />
          )
        })}

        {inputs.slice(0, 3).map((label, i) => (
          <g key={`input-${i}`}>
            <rect
              x="20"
              y={NODE_Y[i]}
              width="125"
              height="45"
              fill="var(--node-in-bg)"
              stroke="var(--node-in-border)"
              strokeWidth="1"
            />
            <text
              x="32"
              y={NODE_Y[i] + 22.5}
              dominantBaseline="middle"
              fill="#ffffff"
              fontFamily="var(--font-inter), sans-serif"
              fontWeight="600"
              fontSize="12.1"
            >
              {label}
            </text>
            <line
              x1="145"
              y1={[134, 203, 272][i]}
              x2="262"
              y2={[134, 203, 272][i]}
              stroke="var(--fig-edge-in)"
              strokeWidth="1.85"
            />
            <path
              d={`M 262 ${[134, 203, 272][i]} L 256 ${[134, 203, 272][i] - 3} L 256 ${[134, 203, 272][i] + 3} Z`}
              fill="var(--fig-edge-in)"
            />
          </g>
        ))}

        {features.slice(0, 3).map((f, i) => (
          <g key={`feature-${i}`}>
            <rect
              x="264"
              y={NODE_Y[i]}
              width="158"
              height="45"
              fill="var(--node-feat-bg)"
              stroke="var(--node-feat-border)"
              strokeWidth="1"
            />
            <text
              x="276"
              y={NODE_Y[i] + 22.5}
              dominantBaseline="middle"
              fill="#ffffff"
              fontFamily="var(--font-inter), sans-serif"
              fontWeight="600"
              fontSize="12.1"
            >
              {f.name}
            </text>
            <text
              x={264 + 114}
              y={NODE_Y[i] + 22.5}
              dominantBaseline="middle"
              fill="var(--fig-value)"
              fontFamily="var(--font-plex-mono), monospace"
              fontWeight="500"
              fontSize="10.4"
            >
              {signed(f.value)}
            </text>
          </g>
        ))}

        {output && (
          <g>
            <rect
              x="552"
              y="181"
              width="149"
              height="45"
              fill="var(--node-out-bg)"
              stroke="var(--node-out-border)"
              strokeWidth="1"
            />
            <text
              x="564"
              y="203.5"
              dominantBaseline="middle"
              fill="#ffffff"
              fontFamily="var(--font-inter), sans-serif"
              fontWeight="600"
              fontSize="12.1"
            >
              {output.name}
            </text>
            <text
              x={552 + 105}
              y="203.5"
              dominantBaseline="middle"
              fill="var(--fig-value)"
              fontFamily="var(--font-plex-mono), monospace"
              fontWeight="500"
              fontSize="10.4"
            >
              {signed(output.value)}
            </text>
          </g>
        )}

        <g
          fill="#d4d8e0"
          fontFamily="var(--font-inter), sans-serif"
          fontWeight="400"
          fontSize="10.4"
        >
          <rect x="20" y="341" width="10" height="2" fill="var(--fig-edge-in)" />
          <text x="36" y="345">Input path</text>
          <rect x="105" y="341" width="10" height="2" fill="var(--fig-edge-pos)" />
          <text x="121" y="345">Positive contribution</text>
        </g>
      </svg>
    </div>
  )
}
