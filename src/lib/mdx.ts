import type { ReactNode } from 'react'
import { evaluate } from '@mdx-js/mdx'
import { jsx, jsxs, Fragment } from 'react/jsx-runtime'
import remarkMath from 'remark-math'
import { fromHtml } from 'hast-util-from-html'
import { mathjax } from '@mathjax/src/js/mathjax.js'
import { TeX } from '@mathjax/src/js/input/tex.js'
import { SVG } from '@mathjax/src/js/output/svg.js'
import { liteAdaptor } from '@mathjax/src/js/adaptors/liteAdaptor.js'
import { RegisterHTMLHandler } from '@mathjax/src/js/handlers/html.js'
import '@mathjax/src/js/input/tex/base/BaseConfiguration.js'
import '@mathjax/src/js/input/tex/ams/AmsConfiguration.js'
import { MathJaxStix2Font } from '@mathjax/mathjax-stix2-font/js/svg.js'

type ComponentMap = Record<string, React.ComponentType<any>>

let converter: { convert: (tex: string, opts: { display: boolean }) => any; adaptor: any } | null =
  null

function getConverter() {
  if (!converter) {
    const adaptor = liteAdaptor()
    RegisterHTMLHandler(adaptor)
    const tex = new TeX({ packages: ['base', 'ams'] })
    const svg = new SVG({ fontData: MathJaxStix2Font, fontCache: 'none' })
    const html = mathjax.document('', { InputJax: tex, OutputJax: svg })
    converter = {
      convert: (source: string, opts: { display: boolean }) =>
        html.convert(source, opts),
      adaptor,
    }
  }
  return converter
}

function texToSvg(source: string, display: boolean): string {
  const { convert, adaptor } = getConverter()
  const node = convert(source, { display })
  const serialized: string = adaptor.outerHTML(node)
  return serialized
    .replace(/ data-latex="[^"]*"/g, '')
    .replace(/ data-mjx-texclass="[^"]*"/g, '')
}

function mathToHast(svgString: string) {
  const frag = fromHtml(`<div>${svgString}</div>`, { fragment: true })
  const div = frag.children[0] as any
  return div.children as any[]
}

function makeMathPlugin() {
  return function rehypeMathJaxSvg() {
    return (tree: any) => {
      function transform(node: any): any {
        if (!node || !Array.isArray(node.children)) return node

        if (node.type === 'element' && node.tagName === 'pre') {
          const code = node.children?.find(
            (c: any) => c.type === 'element' && c.tagName === 'code',
          )
          const classes: string[] = code?.properties?.className ?? []
          if (code && classes.includes('language-math') && classes.includes('math-display')) {
            const tex = code.children?.map((c: any) => c.value ?? '').join('') ?? ''
            const svg = texToSvg(tex, true)
            return {
              type: 'element',
              tagName: 'div',
              properties: { className: ['mdx-equation'] },
              children: mathToHast(svg),
            }
          }
        }

        const newChildren: any[] = []
        for (const child of node.children) {
          if (child.type === 'element' && child.tagName === 'code') {
            const classes: string[] = child.properties?.className ?? []
            if (classes.includes('language-math') && classes.includes('math-inline')) {
              const tex =
                child.children?.map((c: any) => c.value ?? '').join('') ?? ''
              const svg = texToSvg(tex, false)
              newChildren.push({
                type: 'element',
                tagName: 'span',
                properties: { className: ['mdx-math-inline'] },
                children: mathToHast(svg),
              })
              continue
            }
          }
          newChildren.push(transform(child))
        }
        node.children = newChildren
        return node
      }
      transform(tree)
    }
  }
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export type Heading = { id: string; label: string }

export function extractHeadings(source: string): Heading[] {
  const headings: Heading[] = []
  let inFence = false
  for (const line of source.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const match = line.match(/^##\s+(.+?)\s*#*\s*$/)
    if (match) {
      const label = match[1].replace(/[*_`]/g, '')
      headings.push({ id: slugifyHeading(label), label })
    }
  }
  return headings
}

export async function renderMdx(source: string, components: ComponentMap): Promise<ReactNode> {
  const { default: Content } = await evaluate(source, {
    ...({ jsx, jsxs, Fragment } as any),
    remarkPlugins: [remarkMath],
    rehypePlugins: [makeMathPlugin()],
    development: false,
  })
  return (Content as any)({ components }) as ReactNode
}
