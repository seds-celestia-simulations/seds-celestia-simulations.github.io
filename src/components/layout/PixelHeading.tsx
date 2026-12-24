import type { CSSProperties, ElementType } from 'react'

type Props = {
  text: string
  as?: ElementType
  letterSize: number
  restSize: number
  color: string
  box: { width: number; height: number }
  className?: string
  style?: CSSProperties
}

export function PixelHeading({
  text,
  as: Tag = 'h2',
  letterSize,
  restSize,
  color,
  box,
  className,
  style,
}: Props) {
  const first = text.slice(0, 1)
  const rest = text.slice(1)
  return (
    <Tag
      className={`pixel-heading ${className ?? ''}`}
      aria-label={text}
      data-letter-size={letterSize}
      style={{ margin: 0, ...style }}
    >
      <span
        aria-hidden="true"
        className="pixel-heading-box"
        style={{
          width: box.width,
          height: box.height,
          background: color,
        }}
      >
        <span className="pixel-letter" style={{ fontSize: letterSize }}>
          {first}
        </span>
      </span>
      <span aria-hidden="true" className="pixel-rest" style={{ fontSize: restSize }}>
        {rest}
      </span>
    </Tag>
  )
}
