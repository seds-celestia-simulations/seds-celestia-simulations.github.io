import { formatDateUTC } from '@/lib/dates'

export type MetaFields = {
  published?: string
  authors?: string[]
  people?: string[]
  topics?: string[]
}

function NameList({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name, i) => (
        <span key={`${name}-${i}`} className="meta-topic-line">
          {name}
        </span>
      ))}
    </>
  )
}

export function MetaRail({ published, authors, people, topics }: MetaFields) {
  const rows: { label: string; value: React.ReactNode }[] = []
  if (published) rows.push({ label: 'Published', value: formatDateUTC(published) })
  if (authors?.length) rows.push({ label: 'Authors', value: <NameList names={authors} /> })
  else if (people?.length) rows.push({ label: 'People', value: <NameList names={people} /> })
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
