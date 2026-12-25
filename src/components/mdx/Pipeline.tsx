export function Pipeline({
  steps,
  caption,
}: {
  steps: string[]
  caption?: string
}) {
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}>
        {steps.map((s, i) => (
          <div key={`${s}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {i > 0 ? <span style={{ color: '#ffffff' }}>→</span> : null}
            <div
              style={{
                width: 96,
                height: 96,
                border: '1px solid #e6e8e6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontFamily: 'var(--font-plex-mono), monospace',
                fontSize: 11,
              }}
            >
              {s}
            </div>
          </div>
        ))}
      </div>
      {caption ? (
        <div
          style={{
            marginTop: 4,
            color: '#ffffff',
            fontFamily: 'var(--font-plex-mono), monospace',
            fontSize: 11,
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  )
}
