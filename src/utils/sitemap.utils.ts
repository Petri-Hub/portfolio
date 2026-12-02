import type { SitemapItem } from '@astrojs/sitemap'
import { defaultLanguage, languages } from '@/utils/locale.utils'

const localePrefix = new RegExp(`/(${languages.join('|')})/`)

export const isSitemapPage = (page: string): boolean => {
  return new URL(page).pathname !== '/'
}

export const toSitemapItem = (item: SitemapItem): SitemapItem => {
  const links = item.links ?? []

  if (links.some((link) => link.lang === 'x-default')) {
    return item
  }

  const defaultUrl = item.url.replace(localePrefix, `/${defaultLanguage}/`)

  return { ...item, links: [...links, { lang: 'x-default', url: defaultUrl }] }
}
