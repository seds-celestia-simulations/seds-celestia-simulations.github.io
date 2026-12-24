import type { Metadata } from 'next'
import { SiteNav } from '@/components/layout/SiteNav'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { RecentPosts } from '@/components/home/RecentPosts'
import { getAllPosts } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Posts — SEDS Celestia Simulations',
  description: 'Writing and updates from SEDS Celestia Simulations.',
}

export default function PostsPage() {
  const posts = getAllPosts()
  return (
    <>
      <SiteNav />
      <main className="list-page page-content">
        <RecentPosts posts={posts} heading="Posts" headingAs="h1" showAllLink={false} />
      </main>
      <SiteFooter />
    </>
  )
}
