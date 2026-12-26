'use client'

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import type { HighlightedCode } from '@/lib/code'

export type CodeBlockProps = {
  payload: string
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the legacy copy path
  }
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    textarea.remove()
    return ok
  } catch {
    return false
  }
}

export function CodeBlock({ payload }: CodeBlockProps) {
  const data = useMemo(() => {
    try {
      return JSON.parse(payload) as HighlightedCode
    } catch {
      return null
    }
  }, [payload])

  const preRef = useRef<HTMLPreElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [overflow, setOverflow] = useState(false)
  const id = useId()

  const lineCount = data?.lines.length ?? 0
  const collapsible = lineCount > 30
  const collapsed = collapsible && !expanded

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    const el = preRef.current
    if (!el) return
    const update = () => setOverflow(el.scrollWidth > el.clientWidth + 1)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [collapsed, lineCount])

  async function copyCode() {
    if (!data) return
    const ok = await writeClipboard(data.code)
    if (!ok) return
    setCopied(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopied(false), 1500)
  }

  if (!data) return null

  const maxDigits = Math.max(
    2,
    String(data.lines[data.lines.length - 1]?.number ?? 1).length,
  )
  const isDiff = data.lang === 'diff'
  const regionId = `code-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <div
      className={`codeblock${collapsed ? ' is-collapsed' : ''}`}
      style={{ '--code-digits': maxDigits } as CSSProperties}
    >
      <div className="codeblock-header">
        <div className="codeblock-title">
          {data.href ? (
            <a href={data.href} target="_blank" rel="noreferrer" title={data.title}>
              {data.title}
            </a>
          ) : (
            <span>{data.title}</span>
          )}
        </div>
        <div className="codeblock-actions">
          <span className="codeblock-lang">{data.lang}</span>
          <button type="button" className="codeblock-copy" onClick={copyCode}>
            {copied ? 'Copied' : 'Copy'}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Copied' : ''}
          </span>
        </div>
      </div>
      <pre
        ref={preRef}
        id={regionId}
        className="codeblock-pre"
        tabIndex={overflow ? 0 : undefined}
      >
        <code className="codeblock-lines">
          {data.lines.map((line) => (
            <span
              key={line.number}
              className={`code-line${line.highlighted ? ' is-highlighted' : ''}${
                line.diff === 'add' ? ' is-diff-add' : ''
              }${line.diff === 'del' ? ' is-diff-del' : ''}`}
            >
              {data.showLineNumbers ? (
                <span className="code-line-number" aria-hidden="true">
                  {line.number}
                </span>
              ) : null}
              {isDiff ? (
                <span className="code-diff-marker" aria-hidden="true">
                  {line.marker ?? ''}
                </span>
              ) : null}
              <span className="code-line-text">
                {line.tokens.map((token, index) => (
                  <span
                    key={index}
                    style={{
                      color: token.color,
                      opacity: token.opacity,
                      fontWeight: token.bold ? 600 : undefined,
                      fontStyle: token.italic ? 'italic' : undefined,
                    }}
                  >
                    {token.text}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
      {collapsible ? (
        <button
          type="button"
          className="codeblock-toggle"
          aria-expanded={expanded}
          aria-controls={regionId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Show fewer lines' : `Show all ${lineCount} lines`}
        </button>
      ) : null}
      {overflow ? (
        <p className="codeblock-scroll-hint">Scroll to see the full code →</p>
      ) : null}
    </div>
  )
}
