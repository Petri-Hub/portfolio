import type { BlogPost } from '@/types/blog.types'
import type { Language } from '@/types/language.types'
import { createCachedRequest } from '@/utils/request.utils'

const blogUrl = 'https://blog.petri.zip'
const requestTimeoutMs = 10000

const xmlEntities: Record<string, string> = {
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&#39;': "'",
  '&amp;': '&',
}

const decodeXml = (text: string): string => {
  return text
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')
    .replace(/&(?:lt|gt|quot|apos|#39|amp);/g, (entity) => xmlEntities[entity] ?? entity)
}

const readTags = (xml: string, tag: string): readonly string[] => {
  const pattern = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g')

  return Array.from(xml.matchAll(pattern), (match) => decodeXml((match[1] ?? '').trim()))
}

const toPost = (itemXml: string, feedUrl: string): BlogPost => {
  const title = readTags(itemXml, 'title')[0]
  const url = readTags(itemXml, 'link')[0]
  const pubDate = readTags(itemXml, 'pubDate')[0]
  const published = pubDate ? new Date(pubDate) : undefined

  if (!title || !url || !published || Number.isNaN(published.getTime())) {
    throw new Error(`PLOG sent a post without a title, link or valid date in ${feedUrl}`)
  }

  return {
    title,
    url,
    date: published.toISOString().slice(0, 10),
    excerpt: readTags(itemXml, 'description')[0] ?? '',
    tags: readTags(itemXml, 'category'),
  }
}

export const getBlogPosts = createCachedRequest(
  async (language: Language): Promise<readonly BlogPost[]> => {
    const feedUrl = `${blogUrl}/${language}/rss.xml`
    const response = await fetch(feedUrl, { signal: AbortSignal.timeout(requestTimeoutMs) })

    if (!response.ok) {
      throw new Error(`PLOG answered ${response.status} for ${feedUrl}`)
    }

    const xml = await response.text()

    if (!xml.includes('<rss')) {
      throw new Error(`PLOG did not send an RSS feed from ${feedUrl}`)
    }

    return Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g), (match) =>
      toPost(match[1] ?? '', feedUrl),
    )
  },
)
