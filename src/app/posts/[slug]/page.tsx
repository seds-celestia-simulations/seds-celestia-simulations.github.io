import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug, type Post } from '@/lib/content'
import { extractHeadings, renderMdx } from '@/lib/mdx'
import { mdxComponents } from '@/components/mdx'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { ArticleShell } from '@/components/article/ArticleShell'
import { HeroArt } from '@/components/mdx/HeroArt'
import type { RelatedItem } from '@/components/article/RelatedRail'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: `${post.frontmatter.title} — SEDS Celestia Simulations`,
    description: post.frontmatter.summary,
  }
}

function toRelated(post: Post): RelatedItem {
  return {
    slug: post.slug,
    title: post.frontmatter.title,
    author: post.frontmatter.authors.join(', '),
    tag: post.frontmatter.category.label,
    color: post.frontmatter.category.color,
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const fm = post.frontmatter
  const headings = extractHeadings(post.content)
  const body = await renderMdx(post.content, mdxComponents, `content/posts/${post.slug}.mdx`)

  const all = getAllPosts()
  let related: RelatedItem[]
  if (fm.related?.length) {
    related = fm.related.map((s) => {
      const other = all.find((p) => p.slug === s)
      return other
        ? toRelated(other)
        : { slug: s, title: s, author: '', tag: '', color: 'blue' }
    })
  } else {
    related = all
      .filter((p) => p.slug !== slug)
      .slice(0, 2)
      .map(toRelated)
  }

  const hero =
    fm.hero?.type === 'image' ? (
      <HeroArt cover={fm.hero.src} alt={fm.hero.alt} />
    ) : (
      <HeroArt layers={fm.hero?.layers} />
    )

  return (
    <>
      <SiteNav />
      <ArticleShell
        title={fm.title}
        headings={headings}
        meta={{ published: fm.date, authors: fm.authors, topics: fm.topics }}
        related={related}
        hero={hero}
      >
        {body}
      </ArticleShell>
      <SiteFooter />
    </>
  )
}
