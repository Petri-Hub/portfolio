import type { Strings } from '@/types/i18n.types'

export const daysPerWeek = 7
export const siteTimeZone = 'America/Sao_Paulo'

const millisecondsPerDay = 86_400_000
const daysPerMonth = 30
const daysPerYear = 365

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

export const formatMonthsDuration = (totalMonths: number, tag: string): string => {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const formatUnit = (value: number, unit: 'year' | 'month'): string =>
    new Intl.NumberFormat(tag, { style: 'unit', unit, unitDisplay: 'long' }).format(value)

  return new Intl.ListFormat(tag, { style: 'long', type: 'unit' }).format([
    formatUnit(years, 'year'),
    formatUnit(months, 'month'),
  ])
}

type RelativeAge = {
  key: keyof Strings['activity']['relativeTime']
  count?: number
}

const toCalendarDay = (value: Date): number => {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: siteTimeZone }).format(value)

  return Date.parse(`${date}T00:00:00Z`)
}

export const getDaysSince = (dateTime: string, now: Date): number => {
  return Math.round((toCalendarDay(now) - toCalendarDay(new Date(dateTime))) / millisecondsPerDay)
}

export const getRelativeAge = (days: number): RelativeAge => {
  if (days <= 0) {
    return { key: 'today' }
  }

  if (days === 1) {
    return { key: 'yesterday' }
  }

  if (days < daysPerWeek) {
    return { key: 'daysAgoTemplate', count: days }
  }

  if (days < 2 * daysPerWeek) {
    return { key: 'lastWeek' }
  }

  if (days < 4 * daysPerWeek) {
    return { key: 'fewWeeksAgo' }
  }

  if (days < 2 * daysPerMonth) {
    return { key: 'lastMonth' }
  }

  if (days < daysPerYear) {
    return { key: 'monthsAgoTemplate', count: Math.floor(days / daysPerMonth) }
  }

  return { key: 'overYearAgo' }
}
