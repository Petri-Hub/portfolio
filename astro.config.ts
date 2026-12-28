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
      name: 'IBM Plex Sans',
      cssVariable: '--font-text',
      weights: [400, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Departure Mono',
      cssVariable: '--font-mono',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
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
    /* The site was a desktop with windows before. */
    ...Object.fromEntries(
      languages.flatMap((language) => [
        [`/${language}/desktop`, `/${language}/apps`],
        [`/${language}/projects/all/[repo]`, `/${language}/projects/[repo]`],
      ]),
    ),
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
