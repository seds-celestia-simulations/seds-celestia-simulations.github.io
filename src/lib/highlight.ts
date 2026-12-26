import {
  bundledLanguages,
  createHighlighter,
  type Highlighter,
  type LanguageRegistration,
  type ThemeRegistration,
} from 'shiki'
import type { CodeLine, CodeToken, HighlightedCode } from './code'

const FG = '#e6e8e6'
const THEME_NAME = 'celestia'

const theme: ThemeRegistration = {
  name: THEME_NAME,
  type: 'dark',
  colors: {
    'editor.background': '#000000',
    'editor.foreground': FG,
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#e6e8e68c', fontStyle: 'italic' },
    },
    {
      scope: ['string', 'punctuation.definition.string'],
      settings: { foreground: '#1a936f', fontStyle: '' },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other'],
      settings: { foreground: '#ff3f00', fontStyle: '' },
    },
    {
      scope: [
        'keyword',
        'storage.modifier',
        'storage.type.function',
        'storage.type.class',
        'storage.type.interface',
        'storage.type.enum',
        'storage.type.struct',
        'storage.type.namespace',
        'storage.type.template',
        'storage.type.ts',
        'storage.type.js',
        'storage.type.rust',
        'storage.type.c',
        'storage.type.cpp',
      ],
      settings: { foreground: '#ff3f00', fontStyle: '' },
    },
    {
      scope: ['storage.type'],
      settings: { foreground: '#ffffff', fontStyle: 'bold' },
    },
    {
      scope: [
        'entity.name.function',
        'entity.name.type',
        'entity.name.class',
        'entity.name.struct',
        'entity.name.enum',
        'entity.name.interface',
        'entity.name.namespace',
        'entity.name.module',
        'entity.name.type.parameter',
        'entity.other.inherited-class',
        'support.function',
        'support.type',
        'support.class',
        'variable.function',
      ],
      settings: { foreground: '#ffffff', fontStyle: 'bold' },
    },
    {
      scope: ['variable', 'variable.parameter', 'variable.other', 'variable.other.readwrite', 'variable.other.constant'],
      settings: { foreground: FG, fontStyle: '' },
    },
    {
      scope: ['support.type.property-name.json', 'support.type.property-name'],
      settings: { foreground: '#1a936f', fontStyle: '' },
    },
    {
      scope: ['entity.name.tag.yaml'],
      settings: { foreground: FG, fontStyle: '' },
    },
    {
      scope: ['markup.inserted'],
      settings: { foreground: '#1a936f', fontStyle: '' },
    },
    {
      scope: ['markup.deleted', 'markup.changed'],
      settings: { foreground: '#ff3f00', fontStyle: '' },
    },
  ],
}

const SHIKI_LANGS = [
  'python',
  'rust',
  'ts',
  'tsx',
  'js',
  'c',
  'cpp',
  'glsl',
  'wgsl',
  'bash',
  'json',
  'yaml',
  'toml',
  'diff',
] as const

const LANGUAGE_ALIASES: Record<string, string> = {
  python: 'python',
  py: 'python',
  rust: 'rust',
  rs: 'rust',
  ts: 'ts',
  typescript: 'ts',
  tsx: 'tsx',
  js: 'js',
  javascript: 'js',
  jsx: 'tsx',
  c: 'c',
  cpp: 'cpp',
  'c++': 'cpp',
  cc: 'cpp',
  cxx: 'cpp',
  hpp: 'cpp',
  glsl: 'glsl',
  wgsl: 'wgsl',
  cuda: 'cuda',
  cu: 'cuda',
  bash: 'bash',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  json: 'json',
  jsonc: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  toml: 'toml',
  diff: 'diff',
  patch: 'diff',
  text: 'text',
  plaintext: 'text',
  txt: 'text',
}

export function normalizeLanguage(raw: string | null | undefined): {
  lang: string
  shikiLang: string | null
  unknown: boolean
} {
  const value = (raw ?? '').trim().toLowerCase()
  if (!value) return { lang: 'text', shikiLang: null, unknown: false }
  const mapped = LANGUAGE_ALIASES[value]
  if (!mapped) return { lang: raw!.trim(), shikiLang: null, unknown: true }
  if (mapped === 'text') return { lang: 'text', shikiLang: null, unknown: false }
  return { lang: mapped, shikiLang: mapped, unknown: false }
}

const WGSL_KEYWORDS = new Set(['let', 'var', 'const', 'alias', 'override'])

let highlighterPromise: Promise<Highlighter> | null = null

async function createCudaRegistration(): Promise<LanguageRegistration> {
  const mod: any = await bundledLanguages.cpp()
  const registrations: LanguageRegistration[] = mod.default ?? mod
  const cpp = registrations[registrations.length - 1]
  return {
    ...cpp,
    name: 'cuda',
    displayName: 'CUDA',
    aliases: ['cu'],
    scopeName: 'source.cuda',
    patterns: [
      {
        match:
          '\\b(__global__|__device__|__host__|__shared__|__constant__|__managed__|__launch_bounds__|__restrict__)\\b',
        name: 'keyword.other.cuda',
      },
      {
        match: '\\b(threadIdx|blockIdx|blockDim|gridDim|warpSize)\\b',
        name: 'variable.other.cuda',
      },
      {
        match: '\\b(__syncthreads)\\b',
        name: 'entity.name.function.cuda',
      },
      {
        match:
          '\\b(uchar[234]?|ushort[234]?|uint[234]?|ulonglong[234]?|float[234]?|double[234]?|half[234]?|dim3)\\b',
        name: 'storage.type.cuda',
      },
      ...(cpp.patterns ?? []),
    ],
  }
}

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const cuda = await createCudaRegistration()
      return createHighlighter({
        themes: [theme],
        langs: [...SHIKI_LANGS, cuda],
      })
    })()
  }
  return highlighterPromise
}

function toToken(token: { content: string; color?: string; fontStyle?: number }): CodeToken {
  const color = token.color?.toLowerCase()
  if (color === '#e6e8e68c') {
    return { text: token.content, color: FG, opacity: 0.55, italic: true }
  }
  return {
    text: token.content,
    color: token.color ?? FG,
    bold: Boolean(token.fontStyle && token.fontStyle & 2),
    italic: Boolean(token.fontStyle && token.fontStyle & 1),
  }
}

function plainLines(code: string, startLine: number): CodeLine[] {
  return code.split('\n').map((line, index) => ({
    number: startLine + index,
    tokens: line ? [{ text: line, color: FG }] : [],
  }))
}

function stripLeadingMarker(tokens: CodeToken[], marker: string): CodeToken[] {
  let remaining = marker
  const out: CodeToken[] = []
  for (const token of tokens) {
    if (!remaining) {
      out.push(token)
      continue
    }
    if (token.text.startsWith(remaining)) {
      const text = token.text.slice(remaining.length)
      remaining = ''
      if (text) out.push({ ...token, text })
    } else if (token.text === '') {
      continue
    } else {
      out.push(token)
      remaining = ''
    }
  }
  return out
}

function markDiffLines(lines: CodeLine[], rawLines: string[]): CodeLine[] {
  return lines.map((line, index) => {
    const raw = rawLines[index] ?? ''
    if (/^(--- |\+\+\+ |@@|diff |index )/.test(raw)) return line
    if (raw.startsWith('+')) {
      return {
        ...line,
        diff: 'add',
        marker: '+',
        tokens: stripLeadingMarker(line.tokens, '+'),
      }
    }
    if (raw.startsWith('-')) {
      return {
        ...line,
        diff: 'del',
        marker: '-',
        tokens: stripLeadingMarker(line.tokens, '-'),
      }
    }
    return line
  })
}

export type HighlightOptions = {
  code: string
  lang?: string | null
  title?: string
  href?: string
  showLineNumbers?: boolean
  highlight?: number[]
  startLine?: number
  context?: string
}

export async function highlightCode(options: HighlightOptions): Promise<HighlightedCode> {
  const code = options.code.replace(/\r\n/g, '\n')
  const normalized = normalizeLanguage(options.lang)
  if (normalized.unknown) {
    const where = options.context ? ` in ${options.context}` : ''
    console.warn(
      `[code] Unknown language "${(options.lang ?? '').trim()}"${where}; rendering as plain text.`,
    )
  }
  const startLine = options.startLine ?? 1
  const rawLines = code.split('\n')
  let lines: CodeLine[]

  if (!normalized.shikiLang || normalized.lang === 'text') {
    lines = plainLines(code, startLine)
  } else {
    const highlighter = await getHighlighter()
    const result = highlighter.codeToTokens(code, {
      lang: normalized.shikiLang as any,
      theme: THEME_NAME,
    })
    lines = result.tokens.map((lineTokens, index) => {
      let tokens = lineTokens.map(toToken)
      if (normalized.lang === 'wgsl') {
        tokens = tokens.map((token) => {
          if (WGSL_KEYWORDS.has(token.text.trim())) {
            return { text: token.text, color: '#ff3f00' }
          }
          return token
        })
      }
      return { number: startLine + index, tokens }
    })
    if (lines.length < rawLines.length) {
      for (let i = lines.length; i < rawLines.length; i++) {
        lines.push({ number: startLine + i, tokens: [] })
      }
    }
    if (normalized.lang === 'diff') {
      lines = markDiffLines(lines, rawLines)
    }
  }

  if (options.highlight?.length) {
    const highlighted = new Set(options.highlight)
    lines = lines.map((line) =>
      highlighted.has(line.number) ? { ...line, highlighted: true } : line,
    )
  }

  return {
    code,
    lang: normalized.lang,
    title: options.title,
    href: options.href,
    showLineNumbers: options.showLineNumbers ?? false,
    lines,
  }
}
