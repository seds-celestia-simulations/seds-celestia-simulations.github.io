'use client'

import {
  Children,
  isValidElement,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'

type CodeChildProps = { payload?: string }

function tabLabel(child: ReactElement<CodeChildProps>, index: number): string {
  try {
    const data = JSON.parse(child.props.payload ?? '{}')
    if (data.title) return String(data.title)
    if (data.lang) return String(data.lang)
  } catch {
    // fall back to a generic label
  }
  return `Tab ${index + 1}`
}

export function CodeTabs({
  children,
  label = 'Code examples',
}: {
  children?: ReactNode
  label?: string
}) {
  const tabs = Children.toArray(children).filter(isValidElement) as ReactElement<CodeChildProps>[]
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  if (tabs.length === 0) return null
  const current = Math.min(active, tabs.length - 1)

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = current
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = (index + 1) % tabs.length
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        next = (index - 1 + tabs.length) % tabs.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = tabs.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="code-tabs">
      <div className="code-tabs-list" role="tablist" aria-label={label}>
        {tabs.map((child, index) => (
          <button
            key={index}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${index}`}
            className={`code-tabs-tab${index === current ? ' is-active' : ''}`}
            aria-selected={index === current}
            aria-controls={`${base}-panel-${index}`}
            tabIndex={index === current ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {tabLabel(child, index)}
          </button>
        ))}
      </div>
      {tabs.map((child, index) => (
        <div
          key={index}
          role="tabpanel"
          id={`${base}-panel-${index}`}
          aria-labelledby={`${base}-tab-${index}`}
          className="code-tabs-panel"
          hidden={index !== current}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
