import { BLOG_POSTS } from '@/constants'
import posts from '@/content/blog/zh/index.json'

// A translated edition is listed only after its Korean original is published (synced from Notion).
export const CHINESE_BLOG_POSTS = posts.filter(post => BLOG_POSTS.some(original => original.id === post.id))

export function getChineseBlogPost(slug: string) {
  return CHINESE_BLOG_POSTS.find(post => post.id === slug)
}

export function formatChineseArticleDate(date: string) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(date))
}
