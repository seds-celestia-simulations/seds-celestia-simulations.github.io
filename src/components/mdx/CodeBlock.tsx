import type { ReactNode } from 'react'
import { ScrollablePre } from './Scrollable'

export function CodeBlock({
  filename,
  language,
  children,
  code,
}: {
  filename?: string
  language?: string
  children?: ReactNode
  code?: string
}) {
  return (
    <div className="mdx-component">
      <div className="mdx-code-bar">
        <span>{filename ?? ''}</span>
        <span>{language ?? ''}</span>
      </div>
      <ScrollablePre hint="Scroll to see the full code →">
        {code ?? children}
      </ScrollablePre>
    </div>
  )
}
