import type { CodingDay, CodingRange, CodingRanking, CodingStats } from '@/types/coding.types'
import type { ActivityRangeId } from '@/types/desktop.types'
import { isRecord } from '@/utils/json.utils'

type WakapiRanking = {
  name: string
  total_seconds: number
}

type WakapiCategory = {
  name: string
  percent: number
}

type WakapiStats = {
  start: string
  total_seconds: number
  categories: readonly WakapiCategory[]
  languages: readonly WakapiRanking[]
  projects: readonly WakapiRanking[]
}

type WakapiSummary = {
  range: { start: string }
  grand_total: { total_seconds: number }
}

const baseUrl = 'https://lab-wakapi.petri.zip/api/compat/wakatime/v1/users/current'
const requestTimeoutMs = 10000
const timeZone = 'America/Sao_Paulo'
const heatmapDays = 371
const millisecondsPerDay = 86_400_000
const aiCategory = 'ai coding'

const statsRanges: Record<ActivityRangeId, string> = {
  week: 'last_7_days',
  month: 'last_30_days',
  all: 'all_time',
}

const isWakapiRanking = (value: unknown): value is WakapiRanking => {
  return (
    isRecord(value) && typeof value.name === 'string' && typeof value.total_seconds === 'number'
  )
}

const isWakapiCategory = (value: unknown): value is WakapiCategory => {
  return isRecord(value) && typeof value.name === 'string' && typeof value.percent === 'number'
}

const isWakapiStats = (value: unknown): value is WakapiStats => {
  return (
    isRecord(value) &&
    typeof value.start === 'string' &&
    typeof value.total_seconds === 'number' &&
    Array.isArray(value.categories) &&
    value.categories.every(isWakapiCategory) &&
    Array.isArray(value.languages) &&
    value.languages.every(isWakapiRanking) &&
    Array.isArray(value.projects) &&
    value.projects.every(isWakapiRanking)
  )
}

const isWakapiSummary = (value: unknown): value is WakapiSummary => {
  return (
    isRecord(value) &&
    isRecord(value.range) &&
    typeof value.range.start === 'string' &&
    isRecord(value.grand_total) &&
    typeof value.grand_total.total_seconds === 'number'
  )
}

const getAuthorization = (): string => {
  const apiKey = import.meta.env.WAKAPI_API_KEY

  if (typeof apiKey !== 'string' || apiKey === '') {
    throw new Error('WAKAPI_API_KEY is not set')
  }

  return `Basic ${btoa(apiKey)}`
}

const getJson = async (path: string): Promise<unknown> => {
  const url = `${baseUrl}${path}`
  const response = await fetch(url, {
    headers: { Authorization: getAuthorization() },
    signal: AbortSignal.timeout(requestTimeoutMs),
  })

  if (!response.ok) {
    throw new Error(`Wakapi answered ${response.status} for ${url}`)
  }

  return response.json()
}

const getStats = async (range: string): Promise<WakapiStats> => {
  const body = await getJson(`/stats/${range}`)

  if (!isRecord(body) || !isWakapiStats(body.data)) {
    throw new Error(`Wakapi sent stats in an unexpected shape for ${range}`)
  }

  return body.data
}

const getSummaries = async (): Promise<readonly WakapiSummary[]> => {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone })
  const now = Date.now()
  const start = formatter.format(now - (heatmapDays - 1) * millisecondsPerDay)
  const end = formatter.format(now)
  const body = await getJson(`/summaries?start=${start}&end=${end}`)

  if (!isRecord(body) || !Array.isArray(body.data) || !body.data.every(isWakapiSummary)) {
    throw new Error(`Wakapi sent summaries in an unexpected shape from ${start} to ${end}`)
  }

  return body.data
}

const toRankings = (items: readonly WakapiRanking[]): readonly CodingRanking[] => {
  return items.map((item) => ({ name: item.name, seconds: Math.round(item.total_seconds) }))
}

const toCodingRange = (stats: WakapiStats): CodingRange => {
  const ai = stats.categories.find((category) => category.name === aiCategory)

  return {
    totalSeconds: Math.round(stats.total_seconds),
    aiPercent: ai?.percent ?? 0,
    languages: toRankings(stats.languages),
    projects: toRankings(stats.projects),
  }
}

const toCodingDay = (summary: WakapiSummary): CodingDay => {
  return {
    date: summary.range.start.slice(0, 10),
    seconds: Math.round(summary.grand_total.total_seconds),
  }
}

export const getCodingStats = async (): Promise<CodingStats> => {
  const [week, month, all, summaries] = await Promise.all([
    getStats(statsRanges.week),
    getStats(statsRanges.month),
    getStats(statsRanges.all),
    getSummaries(),
  ])

  return {
    ranges: { week: toCodingRange(week), month: toCodingRange(month), all: toCodingRange(all) },
    days: summaries.map(toCodingDay),
    trackingSince: all.start.slice(0, 10),
  }
}
