import type { Strings } from '@/types/i18n.types'
import { enUs } from './en-us'

export const ptBr: Strings = {
  ...enUs,
  site: {
    name: 'Fernando Petri',
    language: 'Read in English',
  },
  home: {
    title: 'Engenheiro de software',
    description: 'Engenheiro de software focado em backend e plataforma, no Brasil.',
    heading: 'Fernando Petri',
    paragraphs: [
      'Engenheiro de software há quatro anos, nos últimos tempos em sistemas financeiros: meios de pagamento, integrações bancárias e a infraestrutura que mantém tudo de pé. Trabalho na stack inteira, mas rendo mais onde o backend encontra a plataforma.',
      'Quase tudo o que sei de backend e infraestrutura aprendi em produção, não em curso. Também construo minhas próprias ferramentas de agentes, porque um plano que um modelo consegue seguir vale mais do que um autocomplete mais rápido.',
      'Moro no Brasil e trabalho remoto. Este site está sendo refeito, então vem mais por aí.',
    ],
    links: 'Em outros lugares',
  },
  errors: {
    404: {
      title: 'Página não encontrada',
      heading: 'Esta página não existe',
      description:
        'O endereço pode estar errado, ou a página mudou de lugar com a reforma do site.',
      back: 'Voltar para o início',
    },
    500: {
      title: 'Erro no servidor',
      heading: 'Algo deu errado',
      description:
        'Não foi possível carregar a página. Tente novamente em instantes ou volte para o início.',
      back: 'Voltar para o início',
    },
  },
}
