'use client'

import { useEffect, useRef } from 'react'

type Fn = (a: number, b: number) => number

const GATE_FNS: Record<string, Fn> = {
  AND: (a, b) => a * b,
  OR: (a, b) => a + b - a * b,
  XOR: (a, b) => a + b - 2 * a * b,
}

export function GateHeatmaps() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!rootRef.current) return
    rootRef.current.querySelectorAll('canvas').forEach((canvas) => {
      const context = canvas.getContext('2d')
      const fn = GATE_FNS[canvas.dataset.g ?? '']
      if (!context || !fn) return
      for (let i = 0; i < 32; i++) {
        for (let j = 0; j < 32; j++) {
          const value = fn(i / 31, 1 - j / 31)
          const t = Math.abs(value - 0.5) * 2
          const color = value < 0.5 ? [14, 52, 160] : [255, 63, 0]
          context.fillStyle = `rgb(${color.map((channel) => (channel * t) | 0)})`
          context.fillRect(i, j, 1, 1)
        }
      }
    })
  }, [])

  return (
    <div className="mdx-component" ref={rootRef}>
      <div className="mdx-three">
        {['AND', 'OR', 'XOR'].map((name) => (
          <div key={name}>
            {name}
            <canvas width="32" height="32" data-g={name} />
          </div>
        ))}
      </div>
      <p className="mdx-cap">Blue 0, black 0.5, orange 1. a →, b ↑</p>
    </div>
  )
}
