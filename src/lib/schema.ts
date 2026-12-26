import { z } from 'zod'

export const colorSchema = z.enum(['orange', 'blue', 'green'])
export type AccentColor = z.infer<typeof colorSchema>

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'must be YYYY-MM-DD')
  .refine((s) => !Number.isNaN(Date.parse(`${s}T00:00:00Z`)), 'must be a valid calendar date')

const stringList = z.union([
  z.array(z.string().min(1)).min(1),
  z
    .string()
    .min(1)
    .transform((s) => s.split(',').map((part) => part.trim()).filter(Boolean)),
])

const postFrontmatterObject = z.object({
  title: z.string().min(1),
  date: isoDate,
  author: stringList.optional(),
  authors: stringList.optional(),
  team: z.string().min(1),
  topics: z.array(z.string().min(1)),
  category: z.object({
    label: z.string().min(1),
    color: colorSchema,
  }),
  summary: z.string().min(1),
  hero: z
    .discriminatedUnion('type', [
      z.object({
        type: z.literal('network'),
        layers: z.array(z.array(z.number())),
      }),
      z.object({
        type: z.literal('image'),
        src: z.string().min(1),
        alt: z.string().min(1),
      }),
    ])
    .optional(),
  cover: z.string().min(1).optional(),
  related: z.array(z.string().min(1)).optional(),
  draft: z.boolean().optional(),
})
export const postFrontmatterSchema = postFrontmatterObject
  .refine((data) => data.authors !== undefined || data.author !== undefined, {
    message: 'either authors or author is required',
    path: ['authors'],
  })
  .transform(({ author, authors, ...data }) => {
    return { ...data, authors: authors ?? author ?? [] }
  })
export type PostFrontmatter = z.infer<typeof postFrontmatterSchema>

export const projectFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  accent: colorSchema,
  order: z.number(),
  cover: z.string().min(1).optional(),
  year: z.union([z.string().min(1), z.number()]).transform(String).optional(),
  people: stringList.optional(),
})
export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>

const memberSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1).optional(),
  email: z.string().min(1).optional(),
  github: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  website: z.string().url().optional(),
})
export type TeamMember = z.infer<typeof memberSchema>

export const teamYearSchema = z.object({
  year: z.number().int(),
  core: z.array(memberSchema),
  crew: z.array(memberSchema),
})
export type TeamYear = z.infer<typeof teamYearSchema>

export const siteConfigSchema = z.object({
  defaultOpenYear: z.number().int().optional(),
  contact: z.object({ email: z.string().email() }),
  socials: z.array(z.object({ label: z.string().min(1), href: z.string().min(1) })),
})
export type SiteConfig = z.infer<typeof siteConfigSchema>

export const postBodySchema = z.object({})
export type PostBody = z.infer<typeof postBodySchema>
