import type { HeatCell, HeatEntry, Heatmap } from '@/types/heatmap.types'
import { daysPerWeek, parseDate, toIsoDate } from '@/utils/date.utils'

export const toHeatmap = (entries: readonly HeatEntry[], tag: string): Heatmap => {
  const today = entries.at(-1)

  if (!today) {
    return { columns: 0, offset: 0, cells: [], months: [], todayColumn: 0 }
  }

  const cells: HeatCell[] = entries.map((entry) => ({
    ...entry,
    isToday: entry.date === today.date,
    isFuture: false,
  }))

  const yearEnd = new Date(parseDate(today.date).getFullYear(), 11, 31, 12)

  const next = parseDate(today.date)
  next.setDate(next.getDate() + 1)

  while (next <= yearEnd) {
    cells.push({ date: toIsoDate(next), level: 0, title: '', isToday: false, isFuture: true })
    next.setDate(next.getDate() + 1)
  }

  const offset = parseDate(entries[0]?.date ?? today.date).getDay()
  const columns = Math.ceil((offset + cells.length) / daysPerWeek)
  const month = new Intl.DateTimeFormat(tag, { month: 'short' })
  const months = Array.from({ length: columns }, (_, column) => {
    const start = Math.max(0, column * daysPerWeek - offset)
    const firstOfMonth = cells
      .slice(start, column * daysPerWeek - offset + daysPerWeek)
      .find((cell) => parseDate(cell.date).getDate() === 1)

    return firstOfMonth ? month.format(parseDate(firstOfMonth.date)) : ''
  })

  return {
    columns,
    offset,
    cells,
    months,
    todayColumn: Math.floor((offset + entries.length - 1) / daysPerWeek),
  }
}
