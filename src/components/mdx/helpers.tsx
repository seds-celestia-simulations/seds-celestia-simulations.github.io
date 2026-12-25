import type { ReactNode } from 'react'

export function parseProp<T>(value: T | string): T {
  return typeof value === 'string' ? (JSON.parse(value) as T) : value
}

export function renderSup(text: string): ReactNode {
  const parts: ReactNode[] = []
  const pattern = /\^\{?([\w+]+)\}?/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    parts.push(<sup key={key++}>{match[1]}</sup>)
    lastIndex = pattern.lastIndex
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts.length ? parts : text
}
