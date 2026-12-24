import { formatDateUTC } from '@/lib/dates'

export type MetaFields = {
  published?: string
  team?: string
  topics?: string[]
}

export function MetaRail({ published, team, topics }: MetaFields) {
  const rows: { label: string; value: React.ReactNode }[] = []
  if (published) rows.push({ label: 'Published', value: formatDateUTC(published) })
  if (team) rows.push({ label: 'Team', value: team })
  if (topics && topics.length) {
    rows.push({
      label: 'Topics',
      value: (
        <>
          {topics.map((t) => (
            <span key={t} className="meta-topic-line">
              {t}
            </span>
          ))}
        </>
      ),
    })
  }
  if (!rows.length) return null
  return (
    <dl className="meta-rail">
      {rows.map((row) => (
        <div className="meta-row" key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
