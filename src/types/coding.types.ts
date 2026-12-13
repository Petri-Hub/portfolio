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

export type FlowPoint = {
  start: string
  end: string
  seconds: number
}

export type FlowChart = {
  paths: readonly [string, string, string]
  peaks: readonly { index: number; position: number }[]
}

export type CodingTrend = {
  seconds: number
  beforeSeconds: number
  changePercent: number
}
