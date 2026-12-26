export type CodeToken = {
  text: string
  color?: string
  opacity?: number
  bold?: boolean
  italic?: boolean
}

export type CodeLine = {
  number: number
  tokens: CodeToken[]
  highlighted?: boolean
  diff?: 'add' | 'del'
  marker?: '+' | '-'
}

export type HighlightedCode = {
  code: string
  lang: string
  title?: string
  href?: string
  showLineNumbers: boolean
  lines: CodeLine[]
}
