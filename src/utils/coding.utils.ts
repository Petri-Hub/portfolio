import type {
  CodingDay,
  CodingRanking,
  CodingTrend,
  FlowChart,
  FlowPoint,
  HeatCell,
  Heatmap,
} from '@/types/coding.types'
import type { ActivityRangeId } from '@/types/desktop.types'

type Point = readonly [number, number]

type AxisLabel = {
  position: number
  label: string
}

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

const flowWidth = 1000
const flowCenter = 100
const flowAmplitude = 92
const flowDays: Partial<Record<ActivityRangeId, number>> = { week: 7, month: 30 }
const daysPerWeek = 7
const maxPeaks = 3
const secondsPerMinute = 60
const minutesPerHour = 60
const secondsPerHour = secondsPerMinute * minutesPerHour
const heatMaxSeconds = 4 * secondsPerHour
const heatThresholds = [0.25, 0.5, 0.8] as const

const parseDate = (date: string): Date => new Date(`${date}T12:00:00`)

const toIsoDate = (date: Date): string => {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${date.getFullYear()}-${month}-${day}`
}

const sumSeconds = (days: readonly { seconds: number }[]): number => {
  return days.reduce((total, day) => total + day.seconds, 0)
}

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

export const formatHours = (seconds: number): string => {
  if (seconds < secondsPerHour) {
    return `${Math.max(1, Math.round(seconds / secondsPerMinute))} min`
  }

  return `${(seconds / secondsPerHour).toFixed(seconds < 10 * secondsPerHour ? 1 : 0)} h`
}

export const formatShortDate = (date: string, tag: string): string => {
  return new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'short' }).format(parseDate(date))
}

export const formatMonthYear = (date: string, tag: string): string => {
  return new Intl.DateTimeFormat(tag, { month: 'long', year: 'numeric' }).format(parseDate(date))
}

export const getCodingLanguages = (
  languages: readonly CodingRanking[],
): readonly CodingRanking[] => {
  return languages.filter((language) => !proseLanguages.has(language.name))
}

export const getActiveDays = (days: readonly CodingDay[]): readonly CodingDay[] => {
  return days.filter((day) => day.seconds > 0)
}

export const getBestDay = (days: readonly CodingDay[]): CodingDay | undefined => {
  return days.reduce<CodingDay | undefined>((best, day) => {
    return best === undefined || day.seconds > best.seconds ? day : best
  }, undefined)
}

export const getTrend = (days: readonly CodingDay[], length: number): CodingTrend => {
  const seconds = sumSeconds(days.slice(-length))
  const beforeSeconds = sumSeconds(days.slice(-2 * length, -length))
  const changePercent = beforeSeconds > 0 ? Math.round((seconds / beforeSeconds - 1) * 100) : 0

  return { seconds, beforeSeconds, changePercent }
}

const toDayPoint = (day: CodingDay): FlowPoint => {
  return { start: day.date, end: day.date, seconds: day.seconds }
}

const toWeekPoints = (days: readonly CodingDay[]): readonly FlowPoint[] => {
  const firstActive = days.findIndex((day) => day.seconds > 0)
  const active = firstActive === -1 ? [] : days.slice(firstActive)
  const points: FlowPoint[] = []

  for (let end = active.length; end > 0; end -= daysPerWeek) {
    const week = active.slice(Math.max(0, end - daysPerWeek), end)
    const first = week.at(0)
    const last = week.at(-1)

    if (first && last) {
      points.unshift({ start: first.date, end: last.date, seconds: sumSeconds(week) })
    }
  }

  return points
}

export const toFlowPoints = (
  days: readonly CodingDay[],
  range: ActivityRangeId,
): readonly FlowPoint[] => {
  const length = flowDays[range]

  return length === undefined ? toWeekPoints(days) : days.slice(-length).map(toDayPoint)
}

const toPosition = (index: number, count: number): number => ((index + 0.5) / count) * flowWidth

const roundOne = (value: number): number => Math.round(value * 10) / 10

const toCurve = (points: readonly Point[]): string => {
  return points
    .slice(1)
    .map((point, index) => {
      const previous = points[index]

      if (!previous) {
        return ''
      }

      const middle = (point[0] - previous[0]) / 2

      return `C${previous[0] + middle} ${previous[1]} ${point[0] - middle} ${point[1]} ${point[0]} ${point[1]}`
    })
    .join('')
}

const toBand = (points: readonly FlowPoint[], scale: number, tail: number): string => {
  const max = Math.max(...points.map((point) => point.seconds), 1)
  const halves = points.map((point) =>
    Math.max(tail, (point.seconds / max) * flowAmplitude * scale),
  )
  const edges: readonly Point[] = [
    [0, halves[0] ?? tail],
    ...halves.map((half, index): Point => [toPosition(index, points.length), half]),
    [flowWidth, halves.at(-1) ?? tail],
  ]
  const side = (sign: number): readonly Point[] => {
    return edges.map((edge): Point => [edge[0], roundOne(flowCenter + sign * edge[1])])
  }
  const top = side(-1)
  const bottom = [...side(1)].reverse()
  const start = top[0]
  const end = bottom[0]

  if (!start || !end) {
    return ''
  }

  return `M${start[0]} ${start[1]}${toCurve(top)}L${end[0]} ${end[1]}${toCurve(bottom)}Z`
}

export const toFlowChart = (points: readonly FlowPoint[]): FlowChart => {
  const count = points.length
  const minimumGap = Math.max(2, count / daysPerWeek)
  const peaks: { index: number; position: number }[] = []

  points
    .map((_, index) => index)
    .sort((a, b) => (points[b]?.seconds ?? 0) - (points[a]?.seconds ?? 0))
    .forEach((index) => {
      const isFarEnough = peaks.every((peak) => Math.abs(index - peak.index) >= minimumGap)

      if (peaks.length < maxPeaks && (points[index]?.seconds ?? 0) > 0 && isFarEnough) {
        peaks.push({ index, position: roundOne((toPosition(index, count) / flowWidth) * 100) })
      }
    })

  return {
    paths: [toBand(points, 1, 5), toBand(points, 0.68, 3.5), toBand(points, 0.38, 2)],
    peaks,
  }
}

export const toFlowAxis = (
  points: readonly FlowPoint[],
  range: ActivityRangeId,
  tag: string,
): readonly AxisLabel[] => {
  const weekday = new Intl.DateTimeFormat(tag, { weekday: 'short' })
  const month = new Intl.DateTimeFormat(tag, { month: 'short' })
  const labels = points.map((point, index) => {
    const label =
      range === 'week'
        ? weekday.format(parseDate(point.end))
        : range === 'month'
          ? formatShortDate(point.end, tag)
          : month.format(parseDate(point.start))

    return { label, position: roundOne((toPosition(index, points.length) / flowWidth) * 100) }
  })

  if (range === 'week') {
    return labels
  }

  if (range === 'month') {
    return labels.filter((_, index) => index % 5 === 2)
  }

  return labels.filter((item, index) => index === 0 || item.label !== labels[index - 1]?.label)
}

const toHeatLevel = (seconds: number): HeatCell['level'] => {
  if (seconds <= 0) {
    return 0
  }

  const [low, middle, high] = heatThresholds

  if (seconds < heatMaxSeconds * low) {
    return 1
  }

  if (seconds < heatMaxSeconds * middle) {
    return 2
  }

  return seconds < heatMaxSeconds * high ? 3 : 4
}

export const toHeatmap = (days: readonly CodingDay[], tag: string): Heatmap => {
  const today = days.at(-1)

  if (!today) {
    return { columns: 0, offset: 0, cells: [], months: [], todayColumn: 0 }
  }

  const cells: HeatCell[] = days.map((day) => ({
    date: day.date,
    level: toHeatLevel(day.seconds),
    title: `${formatShortDate(day.date, tag)}: ${formatDuration(day.seconds)}`,
    isToday: day.date === today.date,
    isFuture: false,
  }))

  const yearEnd = new Date(parseDate(today.date).getFullYear(), 11, 31, 12)

  const next = parseDate(today.date)
  next.setDate(next.getDate() + 1)

  while (next <= yearEnd) {
    cells.push({ date: toIsoDate(next), level: 0, title: '', isToday: false, isFuture: true })
    next.setDate(next.getDate() + 1)
  }

  const offset = parseDate(days[0]?.date ?? today.date).getDay()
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
    todayColumn: Math.floor((offset + days.length - 1) / daysPerWeek),
  }
}
