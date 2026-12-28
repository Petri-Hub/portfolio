import type { ActivityRangeId } from './desktop.types'

export type CodingRanking = {
  name: string
  seconds: number
}

export type CodingRange = {
  totalSeconds: number
  aiPercent: number
  languages: readonly CodingRanking[]
  projects: readonly CodingRanking[]
}

export type CodingDay = {
  date: string
  seconds: number
}

export type CodingStats = {
  ranges: Record<ActivityRangeId, CodingRange>
  days: readonly CodingDay[]
  trackingSince: string
}
