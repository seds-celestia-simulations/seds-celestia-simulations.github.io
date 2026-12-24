import type { CSSProperties, ElementType } from 'react'

export type PixelBlock = { left: number; top: number; width: number; height: number }
export type PixelTextBox = { left: number; top: number; width: number; height: number }

type Props = {
  text: string
  as?: ElementType
  letterSize: number
  restSize: number
  color: string
  block: PixelBlock
  textBox: PixelTextBox
  align?: 'bottom' | 'center'
  className?: string
  style?: CSSProperties
}

export function PixelHeading({
  text,
  as: Tag = 'h2',
  letterSize,
  restSize,
  color,
  block,
  textBox,
  align = 'bottom',
  className,
  style,
}: Props) {
  const first = text.slice(0, 1)
  const rest = text.slice(1)
  return (
    <Tag
      className={`pixel-heading ${className ?? ''}`}
      aria-label={text}
      style={{ position: 'relative', margin: 0, ...style }}
    >
      <span
        aria-hidden="true"
        className="pixel-heading-block"
        style={{
          left: block.left,
          top: block.top,
          width: block.width,
          height: block.height,
          background: color,
        }}
      />
      <span
        aria-hidden="true"
        className="pixel-heading-text"
        style={{
          left: textBox.left,
          top: textBox.top,
          width: textBox.width,
          height: textBox.height,
          alignItems: align === 'center' ? 'center' : 'flex-end',
        }}
      >
        <span className="pixel-letter" style={{ fontSize: letterSize }}>
          {first}
        </span>
        <span className="pixel-rest" style={{ fontSize: restSize }}>
          {rest}
        </span>
      </span>
    </Tag>
  )
}
