import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import YAML from 'yaml'
import type { ZodError, ZodTypeAny } from 'zod'
import {
  postFrontmatterSchema,
  projectFrontmatterSchema,
  siteConfigSchema,
  teamYearSchema,
  type PostFrontmatter,
  type ProjectFrontmatter,
  type SiteConfig,
  type TeamYear,
} from './schema'

const CONTENT_DIR = join(process.cwd(), 'content')

function formatZodError(filePath: string, error: ZodError): string {
  const issues = error.issues
    .map((issue) => {
      const field = issue.path.length ? issue.path.join('.') : '(root)'
      return `  - ${field}: ${issue.message}`
    })
    .join('\n')
  return `Invalid frontmatter in ${filePath}:\n${issues}`
}

function parseYamlWithSchema<T extends ZodTypeAny>(
  filePath: string,
  raw: string,
  schema: T,
): T['_output'] {
  const data: unknown = YAML.parse(raw)
  const result = schema.safeParse(data)
  if (!result.success) {
    throw new Error(formatZodError(filePath, result.error))
  }
  return result.data
}

function parseMdxWithSchema<T extends ZodTypeAny>(
  filePath: string,
  raw: string,
  schema: T,
): { data: T['_output']; content: string } {
  const parsed = matter(raw)
  const rawData = parsed.data as Record<string, unknown>
  if (rawData && rawData.date instanceof Date) {
    rawData.date = rawData.date.toISOString().slice(0, 10)
  }
  const result = schema.safeParse(rawData)
  if (!result.success) {
    throw new Error(formatZodError(filePath, result.error))
  }
  return { data: result.data, content: parsed.content }
}

function readMdxFiles(dir: string): { slug: string; path: string }[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .sort()
    .map((f) => ({ slug: f.replace(/\.mdx$/, ''), path: join(dir, f) }))
}

export type Post = {
  slug: string
  frontmatter: PostFrontmatter
  content: string
}

export function getAllPosts(): Post[] {
  const dir = join(CONTENT_DIR, 'posts')
  const posts: Post[] = []
  for (const { slug, path } of readMdxFiles(dir)) {
    const raw = readFileSync(path, 'utf8')
    const { data, content } = parseMdxWithSchema(path, raw, postFrontmatterSchema)
    if (data.draft) continue
    posts.push({ slug, frontmatter: data, content })
  }
  return posts.sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date))
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug)
}

export function getAllProjects(): Project[] {
  const dir = join(CONTENT_DIR, 'projects')
  const projects: Project[] = []
  for (const { slug, path } of readMdxFiles(dir)) {
    const raw = readFileSync(path, 'utf8')
    const { data, content } = parseMdxWithSchema(path, raw, projectFrontmatterSchema)
    projects.push({ slug, frontmatter: data, content })
  }
  return projects.sort((a, b) => a.frontmatter.order - b.frontmatter.order)
}

export type Project = {
  slug: string
  frontmatter: ProjectFrontmatter
  content: string
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug)
}

function sortMembersWithRolesFirst<T extends { role?: string }>(members: T[]): T[] {
  return members
    .map((m, i) => ({ m, i }))
    .sort((a, b) => {
      const ar = a.m.role ? 0 : 1
      const br = b.m.role ? 0 : 1
      return ar - br || a.i - b.i
    })
    .map(({ m }) => m)
}

export function getAllTeamYears(): TeamYear[] {
  const dir = join(CONTENT_DIR, 'team')
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'))
    .sort()
  const years: TeamYear[] = []
  for (const f of files) {
    const path = join(dir, f)
    const data = parseYamlWithSchema(path, readFileSync(path, 'utf8'), teamYearSchema)
    years.push({
      ...data,
      core: sortMembersWithRolesFirst(data.core),
      crew: sortMembersWithRolesFirst(data.crew),
    })
  }
  return years.sort((a, b) => b.year - a.year)
}

export function getSiteConfig(): SiteConfig {
  const path = join(CONTENT_DIR, 'site.yaml')
  return parseYamlWithSchema(path, readFileSync(path, 'utf8'), siteConfigSchema)
}
