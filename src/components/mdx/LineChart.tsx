export function LineChart() {
  return (
    <div className="mdx-component">
      <svg viewBox="0 0 720 200">
        <path d="M40 10V170H710" stroke="#e6e8e6" fill="none" />
        <path d="M40 40L200 62L380 80L540 92L710 100" stroke="#ff3f00" strokeWidth="2" fill="none" />
        <text x="44" y="24">
          mean terrain height
        </text>
        <text x="710" y="190" textAnchor="end">
          step
        </text>
      </svg>
    </div>
  )
}
