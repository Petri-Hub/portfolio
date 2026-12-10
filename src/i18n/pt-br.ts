import type { Strings } from '@/types/i18n.types'
import { enUs } from './en-us'

export const ptBr: Strings = {
  ...enUs,
  site: {
    name: 'Fernando Petri',
    language: 'Read in English',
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
