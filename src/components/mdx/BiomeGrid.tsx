const BIOMES = [
  { name: 'Grassland', detail: 'low temp, high humidity', color: 'var(--green)', text: '#fff' },
  { name: 'Rainforest', detail: 'high temp, high humidity', color: 'var(--blue)', text: '#fff' },
  { name: 'Snowy', detail: 'low temp, low humidity', color: 'var(--fg-soft)', text: '#000' },
  { name: 'Desert', detail: 'high temp, low humidity', color: 'var(--orange)', text: '#fff' },
]

export function BiomeGrid() {
  return (
    <div className="mdx-component">
      <div className="mdx-grid mdx-two">
        {BIOMES.map((biome) => (
          <div key={biome.name} style={{ background: biome.color, color: biome.text }}>
            <b>{biome.name}</b>
            <br />
            {biome.detail}
          </div>
        ))}
      </div>
      <p className="mdx-cap">Temperature →, humidity ↑</p>
    </div>
  )
}
