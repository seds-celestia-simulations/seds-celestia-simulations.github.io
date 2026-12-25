import type { ReactNode } from 'react'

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
      <pre>{code ?? children}</pre>
    </div>
  )
}
