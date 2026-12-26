export function Shot({ src, alt }: { src: string; alt?: string }) {
  return (
    <img
      src={src}
      alt={alt ?? ''}
      style={{
        display: 'block',
        width: '100%',
        height: 'auto',
        border: '1px solid #e6e8e6',
      }}
    />
  )
}
