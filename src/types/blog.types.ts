export type BlogPost = {
  title: string
  date: string
  url: string
  excerpt: string
  tags: readonly string[]
  readTime?: string
}

export type BlogFeed = {
  posts: readonly BlogPost[]
  isSample: boolean
}
