export function HeroArt({
  layers,
  cover,
  alt,
  accent = 'orange',
}: {
  layers?: number[][]
  cover?: string
  alt?: string
  accent?: 'orange' | 'blue' | 'green'
}) {
  if (cover) {
    return (
      <div className="hero-art" style={{ background: `var(--${accent})` }}>
        <img src={cover} alt={alt ?? ''} />
      </div>
    )
  }
  const l1 = layers?.[0] ?? [150, 310, 470]
  const l2 = layers?.[1] ?? [110, 240, 380, 510]
  const l3 = layers?.[2] ?? [310]
  const xs = [220, 640, 1060]
  const layersY = [l1, l2, l3]

  const edges: { a: number; b: number; key: string }[] = []
  for (let layer = 0; layer < 2; layer++) {
    for (let i = 0; i < layersY[layer].length; i++) {
      for (let j = 0; j < layersY[layer + 1].length; j++) {
        edges.push({ a: layersY[layer][i], b: layersY[layer + 1][j], key: `${layer}-${i}-${j}` })
      }
    }
  }

  const nodeSizes = [56, 56, 120]
  const nodeFills = ['#ffffff', '#000000', 'var(--blue)']

  return (
    <div className="hero-art" style={{ background: `var(--${accent})` }}>
      <svg viewBox="0 0 1280 620" role="img" aria-label={alt ?? 'Attribution network illustration'}>
        {[0, 1].map((layer) =>
          edges
            .filter((e) => e.key.startsWith(`${layer}-`))
            .map((e) => {
              const x1 = xs[layer]
              const x2 = xs[layer + 1]
              return (
                <path
                  key={e.key}
                  d={`M ${x1} ${e.a} C ${x1 + 210} ${e.a}, ${x2 - 210} ${e.b}, ${x2} ${e.b}`}
                  stroke="#000000"
                  strokeWidth="2"
                  fill="none"
                />
              )
            }),
        )}
        {[0, 1, 2].map((layer) =>
          layersY[layer].map((y, i) => (
            <rect
              key={`${layer}-${i}`}
              x={xs[layer] - nodeSizes[layer] / 2}
              y={y - nodeSizes[layer] / 2}
              width={nodeSizes[layer]}
              height={nodeSizes[layer]}
              fill={nodeFills[layer]}
            />
          )),
        )}
      </svg>
    </div>
  )
}
