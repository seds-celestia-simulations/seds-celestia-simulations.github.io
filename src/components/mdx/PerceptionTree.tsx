import { Scrollable } from './Scrollable'

const G1 = Array.from({ length: 8 }, (_, i) => 45 + i * 90)

function pair(values: number[]) {
  return values.filter((_, i) => !(i % 2)).map((value, i) => (value + values[2 * i + 1]) / 2)
}

const G2 = pair(G1)
const G3 = pair(G2)
const G4 = pair(G3)

function wirePath(a: number, b: number, c: number, d: number) {
  return `M${a} ${b}V${(b + d) / 2}H${c}V${d}`
}

type GateBox = { x: number; y: number; cx: number; label: string }

const GATES: GateBox[] = [
  ...G1.map((v, i) => ({ x: v - 30, y: 96, cx: v, label: `G${i + 1}` })),
  ...G2.map((v) => ({ x: v - 30, y: 160, cx: v, label: 'gate' })),
  ...G3.map((v) => ({ x: v - 30, y: 224, cx: v, label: 'gate' })),
  { x: G4[0] - 30, y: 288, cx: G4[0], label: 'out' },
]

export function PerceptionTree() {
  return (
    <div className="mdx-component">
      <Scrollable className="mdx-scroll" hint="Scroll to see the full diagram →">
        <svg
          viewBox="0 0 720 322"
          style={{ minWidth: 720 }}
          role="img"
          aria-label="Perception tree of 8 gates reducing to 1"
        >
          {G1.map((v, i) => (
            <g key={`in-${i}`}>
              <path d={wirePath(v - 12, 32, v - 12, 96)} fill="none" stroke="#e6e8e6" />
              <path d={`M360 16H${v + 12}V96`} fill="none" stroke="#ff3f00" />
            </g>
          ))}

          {([
            [G1, G2, 128, 160],
            [G2, G3, 192, 224],
            [G3, G4, 256, 288],
          ] as const).map(([from, to, y, z], layer) =>
            from.map((v, i) => (
              <path
                key={`edge-${layer}-${i}`}
                d={wirePath(v, y, to[i >> 1], z)}
                fill="none"
                stroke="#e6e8e6"
              />
            )),
          )}

          {G1.map((v, i) => (
            <text key={`label-${i}`} x={v - 16} y="28" textAnchor="end">
              n{i + 1}
            </text>
          ))}

          <rect x="354" y="8" width="12" height="12" fill="#ff3f00" />
          <text x="372" y="12">
            centre
          </text>

          {GATES.map((gate, i) => (
            <g key={`gate-${i}`}>
              <rect
                x={gate.x}
                y={gate.y}
                width="60"
                height="32"
                fill="#000"
                stroke="#e6e8e6"
              />
              <text x={gate.cx} y={gate.y + 20} textAnchor="middle">
                {gate.label}
              </text>
            </g>
          ))}
        </svg>
      </Scrollable>
      <p className="mdx-cap">8 → 4 → 2 → 1</p>
    </div>
  )
}
