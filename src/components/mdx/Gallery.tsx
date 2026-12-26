import type { ReactNode } from 'react'
import { parseProp } from './helpers'

type GalleryItem = { src: string; alt?: string } | string

export function Gallery({
  caption,
  children,
  items,
}: {
  caption?: string
  children?: ReactNode
  items?: GalleryItem[] | string
}) {
  const list = items ? parseProp<GalleryItem[]>(items) : null
  return (
    <div className="mdx-component">
      <div className="mdx-grid mdx-gal">
        {list
          ? list.map((item, i) => {
              const image = typeof item === 'string' ? { src: item, alt: '' } : item
              return (
                <div className="mdx-ph" key={`${image.src}-${i}`}>
                  <img src={image.src} alt={image.alt ?? ''} />
                </div>
              )
            })
          : children}
      </div>
      {caption ? <p className="mdx-cap">{caption}</p> : null}
    </div>
  )
}
