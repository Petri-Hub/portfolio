import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'
import { defaultLanguage, getLanguageDetails, languages } from './src/utils/locale.utils'
import { isSitemapPage, toSitemapItem } from './src/utils/sitemap.utils'

export default defineConfig({
  site: 'https://petri.zip',
  integrations: [
    sitemap({
      filter: isSitemapPage,
      serialize: toSitemapItem,
      i18n: {
        defaultLocale: defaultLanguage,
        locales: Object.fromEntries(
          languages.map((language) => [language, getLanguageDetails(language).tag]),
        ),
      },
    }),
  ],
  redirects: {
    '/': { status: 302, destination: `/${defaultLanguage}/` },
  },
  i18n: {
    locales: languages,
    defaultLocale: defaultLanguage,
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
