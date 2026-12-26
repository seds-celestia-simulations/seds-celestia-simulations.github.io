const KERNELS: { name: string; values: number[] }[] = [
  { name: 'Identity', values: [0, 0, 0, 0, 1, 0, 0, 0, 0] },
  { name: 'Kx', values: [-1, 0, 1, -2, 0, 2, -1, 0, 1] },
  { name: 'Ky', values: [-1, -2, -1, 0, 0, 0, 1, 2, 1] },
]

export function SobelKernels() {
  return (
    <div className="mdx-component">
      <div className="mdx-three">
        {KERNELS.map((kernel) => (
          <div key={kernel.name}>
            {kernel.name}
            <div className="mdx-kernel">
              {kernel.values.map((value, i) => (
                <i
                  key={i}
                  style={
                    value
                      ? {
                          background: value < 0 ? 'var(--blue)' : 'var(--orange)',
                          color: value < 0 ? '#fff' : 'var(--bg)',
                        }
                      : undefined
                  }
                >
                  {value}
                </i>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
