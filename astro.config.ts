import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'
import { isSitemapPage, toSitemapItem } from './src/utils/sitemap.utils'

export default defineConfig({
  site: 'https://petri.zip',
  integrations: [
    sitemap({
      filter: isSitemapPage,
      serialize: toSitemapItem,
      i18n: {
        defaultLocale: 'pt-br',
        locales: {
          'pt-br': 'pt-BR',
          'en-us': 'en-US',
        },
      },
    }),
  ],
  redirects: {
    '/': { status: 302, destination: '/pt-br/' },
  },
  i18n: {
    locales: ['pt-br', 'en-us'],
    defaultLocale: 'pt-br',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  devToolbar: {
    enabled: true,
    placement: 'bottom-right',
  },
})
