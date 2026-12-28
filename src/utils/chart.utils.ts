import { formatShortDate } from '@/utils/date.utils'

type ChartBar = { when: string; value: number; text: string }

const daysPerWeek = 7

/** Adds the days up in weeks that end today. */
export const toWeeks = (
  days: readonly { date: string; value: number }[],
): readonly { date: string; value: number }[] => {
  const first = days.length % daysPerWeek

  return Array.from({ length: Math.floor(days.length / daysPerWeek) }, (_, index) => {
    const week = days.slice(first + index * daysPerWeek, first + (index + 1) * daysPerWeek)

    return {
      date: week[0]?.date ?? '',
      value: week.reduce((total, { value }) => total + value, 0),
    }
  })
}

export const toBars = (
  items: readonly { date: string; value: number }[],
  tag: string,
  format: (value: number) => string,
): readonly ChartBar[] => {
  return items.map(({ date, value }) => ({
    when: formatShortDate(date, tag),
    value,
    text: format(value),
  }))
}
