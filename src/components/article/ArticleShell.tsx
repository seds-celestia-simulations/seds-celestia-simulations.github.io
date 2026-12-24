import type { ReactNode } from 'react'
import { TableOfContents } from './TableOfContents'
import { MetaRail, type MetaFields } from './MetaRail'
import { RelatedRail, type RelatedItem } from './RelatedRail'
import type { Heading } from '@/lib/mdx'

export function ArticleShell({
  title,
  headings,
  meta,
  related,
  relatedLabel,
  hero,
  children,
}: {
  title: string
  headings: Heading[]
  meta: MetaFields
  related: RelatedItem[]
  relatedLabel?: string
  hero: ReactNode
  children: ReactNode
}) {
  return (
    <main className="page-content article-main">
      <article>
        <h1 className="article-title">{title}</h1>
        <div className="article-grid">
          <div className="article-toc-col">
            <TableOfContents headings={headings} />
          </div>
          <div className="article-center-col">
            <div className="article-hero">{hero}</div>
            <div className="article-body">{children}</div>
          </div>
          <div className="article-right-col">
            <MetaRail {...meta} />
            <RelatedRail items={related} label={relatedLabel} />
          </div>
        </div>
      </article>
    </main>
  )
}
