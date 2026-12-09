import { defineConfig, fontProviders } from 'astro/config'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'
import { defaultLanguage, getLanguageDetails, languages } from './src/utils/locale.utils'
import { isSitemapPage, toSitemapItem } from './src/utils/sitemap.utils'

export default defineConfig({
  site: 'https://petri.zip',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Geologica',
      cssVariable: '--font-display',
      weights: [600, 700, 800],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Golos Text',
      cssVariable: '--font-text',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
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
