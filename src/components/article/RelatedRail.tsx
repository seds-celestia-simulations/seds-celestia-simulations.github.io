import Link from 'next/link'

export type RelatedItem = {
  slug: string
  title: string
  author?: string
  tag: string
  color: 'orange' | 'blue' | 'green'
  href?: string
}

export function RelatedRail({
  items,
  label = 'Related articles',
}: {
  items: RelatedItem[]
  label?: string
}) {
  if (!items.length) return null
  return (
    <aside className="related-rail" aria-label={label}>
      <h2 className="related-label">{label}</h2>
      <div className="related-list">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={item.href ?? `/posts/${item.slug}`}
            className="related-item"
          >
            <span className={`related-tag related-tag-${item.color}`}>{item.tag}</span>
            <span className="related-title">{item.title}</span>
            {item.author ? <span className="related-author">{item.author}</span> : null}
          </Link>
        ))}
      </div>
    </aside>
  )
}
