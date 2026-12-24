'use client'

import { useEffect } from 'react'

type Metric = {
  text: string
  font: string
}

function fontMetrics(ctx: CanvasRenderingContext2D, text: string, font: string) {
  ctx.font = font
  return ctx.measureText(text)
}

function setOffset(el: HTMLElement, dx: number, dy: number) {
  el.style.setProperty('--glyph-dx', `${dx.toFixed(2)}px`)
  el.style.setProperty('--glyph-dy', `${dy.toFixed(2)}px`)
}

function correctGlyph(elements: NodeListOf<HTMLElement>, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  for (const glyph of elements) {
    const box = glyph.closest<HTMLElement>('.pixel-heading-box, .year-label')
    if (!box) continue

    const cs = getComputedStyle(glyph)
    const text = (glyph.textContent ?? '').trim()
    if (!text) continue
    const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    const m = fontMetrics(ctx, text, font)
    const glyphRect = glyph.getBoundingClientRect()
    const boxRect = box.getBoundingClientRect()
    if (!boxRect.width || !boxRect.height) continue

    const target = glyph.closest<HTMLElement>('.pixel-heading') ?? glyph
    const prevDx = parseFloat(target.style.getPropertyValue('--glyph-dx')) || 0
    const prevDy = parseFloat(target.style.getPropertyValue('--glyph-dy')) || 0
    const targetTransform = getComputedStyle(target).transform
    let scaleX = 1
    let scaleY = 1
    if (targetTransform && targetTransform !== 'none') {
      const matrix = new DOMMatrixReadOnly(targetTransform)
      scaleX = Math.hypot(matrix.a, matrix.b) || 1
      scaleY = Math.hypot(matrix.c, matrix.d) || 1
    }
    const baseLeft = glyphRect.left - prevDx * scaleX
    const baseTop = glyphRect.top - prevDy * scaleY

    const fontSize = parseFloat(cs.fontSize)
    const halfLeading = (fontSize - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2
    const baseline = halfLeading + m.fontBoundingBoxAscent
    const inkCenterX =
      baseLeft + ((m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2) * scaleX
    const inkCenterY =
      baseTop +
      (baseline + (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2) * scaleY

    const dx = (boxRect.left + boxRect.width / 2 - inkCenterX) / scaleX
    const dy = (boxRect.top + boxRect.height / 2 - inkCenterY) / scaleY

    setOffset(target, dx, dy)
  }
}

export function GlyphOffset() {
  useEffect(() => {
    let cancelled = false
    let raf = 0
    const canvas = document.createElement('canvas')

    const apply = () => {
      if (cancelled) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        if (cancelled || !document.fonts) return
        correctGlyph(
          document.querySelectorAll<HTMLElement>('.pixel-heading .pixel-letter'),
          canvas,
        )
        correctGlyph(document.querySelectorAll<HTMLElement>('.year-label .year-text'), canvas)
      })
    }

    const start = async () => {
      if (document.fonts) {
        const fonts: Metric[] = []
        for (const el of document.querySelectorAll<HTMLElement>('.pixel-letter, .year-text')) {
          const cs = getComputedStyle(el)
          fonts.push({
            text: (el.textContent ?? '').trim(),
            font: `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,
          })
        }
        await Promise.all(fonts.map(({ text, font }) => document.fonts.load(font, text).catch(() => [])))
        await document.fonts.ready
      }
      apply()
    }

    start()
    window.addEventListener('resize', apply)
    const observer = new MutationObserver(apply)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', apply)
      observer.disconnect()
    }
  }, [])

  return null
}
