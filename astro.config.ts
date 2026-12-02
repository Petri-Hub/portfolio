import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'

const site = 'https://petri.zip'

export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => {
        return page !== `${site}/`
      },
      serialize: (page) => {
        if (!page.links) {
          page.links = []
        }
        if (page.links.some((link) => link.lang === 'x-default')) {
          return page
        }
        page.links.push({
          lang: 'x-default',
          url: page.url.replace(/\/\w{2}-\w{2}\//gi, '/pt-br/'),
        })

        return page
      },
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
