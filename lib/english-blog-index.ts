import { BLOG_POSTS } from '@/constants'
import posts from '@/content/blog/en/index.json'

// A translated edition is listed only after its Korean original is published (synced from Notion).
export const ENGLISH_BLOG_POSTS = posts.filter(post => BLOG_POSTS.some(original => original.id === post.id))

export function getEnglishBlogPost(slug: string) {
  return ENGLISH_BLOG_POSTS.find(post => post.id === slug)
}

export function formatEnglishArticleDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(date))
}
