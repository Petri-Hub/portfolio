import type { Strings } from '@/types/i18n.types'

export const enUs: Strings = {
  site: {
    name: 'Fernando Petri',
    language: 'Ler em português',
  },
  home: {
    title: 'Software engineer',
    description: 'Software engineer working on backend and platform systems, based in Brazil.',
    heading: 'Fernando Petri',
    paragraphs: [
      'Software engineer, four years in, most recently on financial systems: payment rails, banking integrations and the infrastructure that keeps them up. I work across the stack, but I am most useful where the backend meets the platform.',
      'Most of what I know about backend and infrastructure I learned in production rather than in a course. I also build my own agent tooling, because a plan a model can actually follow is worth more than faster autocomplete.',
      'Based in Brazil, working remotely. This site is being rebuilt, so there is more to come.',
    ],
    links: 'Elsewhere',
  },
  errors: {
    404: {
      title: 'Page not found',
      heading: 'This page does not exist',
      description: 'The address may be wrong, or the page moved during the rebuild.',
      back: 'Go back home',
    },
  },
}
