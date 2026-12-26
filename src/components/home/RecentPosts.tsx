import Link from 'next/link'
import { PixelHeading } from '@/components/layout/PixelHeading'
import { getAllPosts } from '@/lib/content'
import { yearOf } from '@/lib/dates'

type Props = {
  posts: { slug: string; frontmatter: { date: string; title: string; authors: string[] } }[]
  allPostsHref?: string
  heading?: string
  headingAs?: 'h1' | 'h2'
  showAllLink?: boolean
}

export function RecentPosts({
  posts,
  allPostsHref = '/posts',
  heading = 'Recent posts',
  headingAs = 'h2',
  showAllLink = true,
}: Props) {
  const grouped = new Map<number, typeof posts>()
  for (const post of posts) {
    const y = yearOf(post.frontmatter.date)
    const list = grouped.get(y) ?? []
    list.push(post)
    grouped.set(y, list)
  }
  const years = Array.from(grouped.keys()).sort((a, b) => b - a)

  return (
    <section className="recent-posts" aria-label={heading}>
      <div className="recent-heading">
        <PixelHeading
          as={headingAs}
          text={heading}
          letterSize={96}
          restSize={64}
          color="var(--orange)"
          box={{ width: 61, height: 73 }}
          className="pixel-heading-recent"
          style={{ width: '100%', height: 100 }}
        />
      </div>
      <div className="recent-headers" aria-hidden="true">
        <span className="recent-header-year">Year</span>
        <span className="recent-header-title">Title</span>
        <span className="recent-header-author">Written by</span>
      </div>
      <div className="post-groups">
        {years.map((year) => (
          <div className="post-group" key={year}>
            <div className="post-group-year">
              <span className="sr-only">{year}</span>
              <span className="year-label" aria-hidden="true">
                <span className="year-text">{year}</span>
              </span>
            </div>
            <div className="post-group-rows">
              {grouped.get(year)!.map((post) => (
                <Link
                  key={post.slug}
                  href={`/posts/${post.slug}`}
                  className="post-row"
                >
                  <span className="post-row-title">{post.frontmatter.title}</span>
                  <span className="post-row-authors">
                    {post.frontmatter.authors.map((author, i) => (
                      <span className="post-row-author" key={`${author}-${i}`}>
                        {author}
                      </span>
                    ))}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showAllLink && (
        <div className="all-link-strip all-link-strip-posts">
          <Link href={allPostsHref} className="all-link">
            All Posts
          </Link>
        </div>
      )}
    </section>
  )
}

export function RecentPostsHome({ max = 6 }: { max?: number }) {
  const posts = getAllPosts().slice(0, max)
  return <RecentPosts posts={posts} />
}
