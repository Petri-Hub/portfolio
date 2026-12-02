import type { Language, LanguageDetails } from '@/types/language.types'

const details: Record<Language, LanguageDetails> = {
  'pt-br': { tag: 'pt-BR', name: 'Português', label: 'PT' },
  'en-us': { tag: 'en-US', name: 'English', label: 'EN' },
}

const isLanguage = (value: string | undefined): value is Language => {
  return value !== undefined && Object.hasOwn(details, value)
}

export const languages: Language[] = Object.keys(details).filter(isLanguage)

export const defaultLanguage: Language = 'pt-br'

export const toLanguage = (locale: string | undefined): Language => {
  if (!isLanguage(locale)) {
    throw new Error(`Locale "${locale}" is not a supported language`)
  }

  return locale
}

export const getLanguageDetails = (language: Language): LanguageDetails => {
  return details[language]
}

export const toOpenGraphLocale = (language: Language): string => {
  return getLanguageDetails(language).tag.replace('-', '_')
}

export const getOtherLanguage = (language: Language): Language => {
  const other = languages.find((candidate) => candidate !== language)

  if (!other) {
    throw new Error(`No language other than "${language}" is supported`)
  }

  return other
}
