import type { CodingRanking } from '@/types/coding.types'

const displayNames: Record<string, string> = {
  Html: 'HTML',
  Javascript: 'JavaScript',
  Typescript: 'TypeScript',
  Tsx: 'TSX',
  Css: 'CSS',
  Json: 'JSON',
  Yaml: 'YAML',
  Hcl: 'HCL',
  Php: 'PHP',
  Sql: 'SQL',
}

const proseLanguages = new Set(['Markdown', 'Text', 'Unknown'])

const secondsPerMinute = 60
const minutesPerHour = 60
const secondsPerHour = secondsPerMinute * minutesPerHour

export const getDisplayName = (name: string): string => displayNames[name] ?? name

export const formatDuration = (seconds: number): string => {
  const totalMinutes = Math.round(seconds / secondsPerMinute)
  const hours = Math.floor(totalMinutes / minutesPerHour)
  const minutes = totalMinutes % minutesPerHour

  if (hours === 0) {
    return `${minutes} min`
  }

  return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`
}

export const formatHours = (seconds: number, tag: string): string => {
  if (seconds < secondsPerHour) {
    return `${Math.max(1, Math.round(seconds / secondsPerMinute))} min`
  }

  const digits = seconds < 10 * secondsPerHour ? 1 : 0
  const hours = new Intl.NumberFormat(tag, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(seconds / secondsPerHour)

  return `${hours} h`
}

/** Whole hours with the word written out, such as `42 hours` or `42 horas`. */
export const formatHourCount = (seconds: number, tag: string): string => {
  return new Intl.NumberFormat(tag, {
    style: 'unit',
    unit: 'hour',
    unitDisplay: 'long',
    maximumFractionDigits: 0,
  }).format(seconds / secondsPerHour)
}

export const getCodingLanguages = (
  languages: readonly CodingRanking[],
): readonly CodingRanking[] => {
  return languages.filter((language) => !proseLanguages.has(language.name))
}
