import { readFileSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import { highlightCode } from './highlight'

const CONTENT_DIR = resolve(process.cwd(), 'content')

type MdastNode = {
  type: string
  name?: string
  value?: string
  lang?: string | null
  meta?: string | null
  attributes?: MdastAttribute[]
  children?: MdastNode[]
}

type MdastAttribute = {
  type: string
  name?: string
  value?: string | null | { type: string; value?: string }
}

type PluginOptions = { context?: string }

function attrValue(node: MdastNode, name: string): string | true | undefined {
  const attr = node.attributes?.find((a) => a.type === 'mdxJsxAttribute' && a.name === name)
  if (!attr) return undefined
  if (attr.value == null) return true
  if (typeof attr.value === 'string') return attr.value
  throw new Error(`Invalid value for "${name}" on <${node.name}>`)
}

function stringAttr(node: MdastNode, name: string): string | undefined {
  const value = attrValue(node, name)
  return typeof value === 'string' ? value : undefined
}

function parseLineRange(raw: string, label: string): { start: number; end: number } {
  const match = raw.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/)
  if (!match) {
    throw new Error(`${label}: invalid line range "${raw}" (expected e.g. "10-40" or "12")`)
  }
  const start = Number(match[1])
  const end = match[2] ? Number(match[2]) : start
  if (start < 1 || end < start) {
    throw new Error(`${label}: invalid line range "${raw}"`)
  }
  return { start, end }
}

function parseHighlight(meta: string): number[] {
  const match = meta.match(/\{([^}]*)\}/)
  if (!match) return []
  const numbers: number[] = []
  for (const part of match[1].split(',')) {
    const trimmed = part.trim()
    if (!trimmed) continue
    const range = trimmed.match(/^(\d+)(?:\s*-\s*(\d+))?$/)
    if (!range) continue
    const start = Number(range[1])
    const end = range[2] ? Number(range[2]) : start
    if (start < 1 || end < start) continue
    for (let n = start; n <= end; n++) numbers.push(n)
  }
  return numbers
}

function parseFenceMeta(meta: string | null | undefined): {
  title?: string
  showLineNumbers: boolean
  highlight: number[]
} {
  if (!meta) return { showLineNumbers: false, highlight: [] }
  const titleMatch = meta.match(/\btitle=(?:"([^"]*)"|'([^']*)')/)
  const title = titleMatch ? (titleMatch[1] ?? titleMatch[2]) : undefined
  return {
    title,
    showLineNumbers: /\bshowLineNumbers\b/.test(meta),
    highlight: parseHighlight(meta),
  }
}

function inferLanguage(path: string): string | undefined {
  const ext = path.toLowerCase().split('.').pop() ?? ''
  const map: Record<string, string> = {
    py: 'python',
    rs: 'rust',
    ts: 'ts',
    tsx: 'tsx',
    js: 'js',
    jsx: 'tsx',
    c: 'c',
    h: 'c',
    cpp: 'cpp',
    cc: 'cpp',
    cxx: 'cpp',
    hpp: 'cpp',
    hh: 'cpp',
    cu: 'cuda',
    cuh: 'cuda',
    glsl: 'glsl',
    vert: 'glsl',
    frag: 'glsl',
    wgsl: 'wgsl',
    sh: 'bash',
    bash: 'bash',
    json: 'json',
    yaml: 'yaml',
    yml: 'yaml',
    toml: 'toml',
    diff: 'diff',
    patch: 'diff',
  }
  return map[ext]
}

function sliceLines(
  text: string,
  range: { start: number; end: number } | undefined,
  label: string,
): { code: string; startLine: number } {
  const allLines = text.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n')
  if (!range) return { code: allLines.join('\n'), startLine: 1 }
  if (range.start > allLines.length) {
    throw new Error(
      `${label}: line ${range.start} is past the end of the file (${allLines.length} lines)`,
    )
  }
  const end = Math.min(range.end, allLines.length)
  return {
    code: allLines.slice(range.start - 1, end).join('\n'),
    startLine: range.start,
  }
}

function codeElement(payload: unknown): MdastNode {
  return {
    type: 'mdxJsxFlowElement',
    name: 'CodeBlock',
    attributes: [
      {
        type: 'mdxJsxAttribute',
        name: 'payload',
        value: JSON.stringify(payload),
      },
    ],
    children: [],
  }
}

async function loadCodeFile(node: MdastNode, context?: string): Promise<MdastNode> {
  const rawPath = stringAttr(node, 'path')
  if (!rawPath) throw new Error('CodeFile: "path" is required')
  const resolved = resolve(CONTENT_DIR, rawPath)
  if (resolved !== CONTENT_DIR && !resolved.startsWith(CONTENT_DIR + sep)) {
    throw new Error(`CodeFile: path must be inside content/ (got "${rawPath}")`)
  }
  let text: string
  try {
    text = readFileSync(resolved, 'utf8')
  } catch {
    throw new Error(`CodeFile: could not read content/${rawPath.replace(/^\/+/, '')}`)
  }
  const linesAttr = stringAttr(node, 'lines')
  const range = linesAttr ? parseLineRange(linesAttr, `CodeFile "${rawPath}"`) : undefined
  const { code, startLine } = sliceLines(
    text,
    range,
    `CodeFile "${rawPath}"`,
  )
  const lang = stringAttr(node, 'lang') ?? inferLanguage(rawPath)
  const title = stringAttr(node, 'title') ?? rawPath
  const showAttr = attrValue(node, 'showLineNumbers')
  const showLineNumbers = showAttr === true || (showAttr === undefined && range !== undefined)
  const payload = await highlightCode({
    code,
    lang,
    title,
    startLine,
    showLineNumbers,
    context: context ?? `CodeFile ${rawPath}`,
  })
  return codeElement(payload)
}

const githubCache = new Map<string, Promise<string>>()

function fetchGitHubFile(rawUrl: string, sourceUrl: string): Promise<string> {
  let cached = githubCache.get(rawUrl)
  if (!cached) {
    cached = (async () => {
      let res: Response
      try {
        res = await fetch(rawUrl, {
          headers: { 'User-Agent': 'seds-celestia-simulations-build' },
        })
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        throw new Error(`GitHubCode: failed to fetch ${sourceUrl}: ${message}`)
      }
      if (!res.ok) {
        throw new Error(
          `GitHubCode: failed to fetch ${sourceUrl} (HTTP ${res.status} ${res.statusText})`,
        )
      }
      return res.text()
    })()
    githubCache.set(rawUrl, cached)
  }
  return cached
}

async function loadGitHubCode(node: MdastNode, context?: string): Promise<MdastNode> {
  const urlString = stringAttr(node, 'url')
  if (!urlString) throw new Error('GitHubCode: "url" is required')
  let url: URL
  try {
    url = new URL(urlString)
  } catch {
    throw new Error(`GitHubCode: invalid URL "${urlString}"`)
  }
  if (url.protocol !== 'https:' || url.hostname !== 'github.com') {
    throw new Error(`GitHubCode: expected an https://github.com/.../blob/<commit>/<path> URL, got "${urlString}"`)
  }
  const parts = url.pathname.split('/').filter(Boolean)
  if (parts.length < 5 || parts[2] !== 'blob') {
    throw new Error(`GitHubCode: expected /<owner>/<repo>/blob/<commit>/<path> in "${urlString}"`)
  }
  const owner = parts[0]
  const repo = parts[1]
  const commit = parts[3]
  if (!/^[0-9a-fA-F]{40}$/.test(commit)) {
    throw new Error(
      `GitHubCode: url must use a full 40-character commit hash, got "${commit}" in ${urlString}`,
    )
  }
  const filePath = parts.slice(4).join('/')
  if (!filePath) throw new Error(`GitHubCode: missing file path in "${urlString}"`)

  let range: { start: number; end: number } | undefined
  if (url.hash) {
    const hashMatch = url.hash.match(/^#L(\d+)(?:-L?(\d+))?$/)
    if (!hashMatch) {
      throw new Error(`GitHubCode: invalid line range "${url.hash}" in ${urlString} (expected #L10-L40)`)
    }
    const start = Number(hashMatch[1])
    const end = hashMatch[2] ? Number(hashMatch[2]) : start
    if (start < 1 || end < start) {
      throw new Error(`GitHubCode: invalid line range "${url.hash}" in ${urlString}`)
    }
    range = { start, end }
  }

  const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${commit}/${filePath}`
  const text = await fetchGitHubFile(rawUrl, urlString)
  const { code, startLine } = sliceLines(text, range, `GitHubCode ${urlString}`)
  const lang = stringAttr(node, 'lang') ?? inferLanguage(filePath)
  const showAttr = attrValue(node, 'showLineNumbers')
  const showLineNumbers = showAttr === true || (showAttr === undefined && range !== undefined)
  const payload = await highlightCode({
    code,
    lang,
    title: `${owner}/${repo}/${filePath}`,
    href: urlString,
    startLine,
    showLineNumbers,
    context: context ?? `GitHubCode ${urlString}`,
  })
  return codeElement(payload)
}

export function remarkCodeBlocks(options: PluginOptions = {}) {
  const context = options.context
  return function codeBlocksPlugin() {
    return async function transform(tree: MdastNode) {
      async function visit(node: MdastNode): Promise<MdastNode> {
        if (node.type === 'code') {
          const meta = parseFenceMeta(node.meta)
          const payload = await highlightCode({
            code: node.value ?? '',
            lang: node.lang,
            title: meta.title,
            showLineNumbers: meta.showLineNumbers,
            highlight: meta.highlight,
            context,
          })
          return codeElement(payload)
        }
        if (
          (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') &&
          node.name === 'CodeFile'
        ) {
          return loadCodeFile(node, context)
        }
        if (
          (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') &&
          node.name === 'GitHubCode'
        ) {
          return loadGitHubCode(node, context)
        }
        if (Array.isArray(node.children)) {
          node.children = await Promise.all(node.children.map((child) => visit(child)))
        }
        return node
      }
      await visit(tree)
      return tree
    }
  }
}
