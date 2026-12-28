export const daysPerWeek = 7
export const siteTimeZone = 'America/Sao_Paulo'

export const parseDate = (date: string): Date => new Date(`${date}T12:00:00`)

export const toIsoDate = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}`
}

export const formatShortDate = (date: string, tag: string): string => {
  return new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'short' }).format(parseDate(date))
}

export const formatMonthYear = (date: string, tag: string): string => {
  return new Intl.DateTimeFormat(tag, { month: 'long', year: 'numeric' }).format(parseDate(date))
}
