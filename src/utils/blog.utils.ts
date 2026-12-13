import type { BlogPost } from '@/types/blog.types'

export type TopicCount = {
  tag: string
  count: number
}

export const getTopicCounts = (posts: readonly BlogPost[]): readonly TopicCount[] => {
  const counts = new Map<string, number>()

  for (const tag of posts.flatMap((post) => post.tags)) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1)
  }

  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count)
}
