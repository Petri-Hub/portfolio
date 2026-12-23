import type { AgentCoding } from '@/types/agent.types'
import type { CodingDay, CodingRange, CodingRanking, CodingStats } from '@/types/coding.types'
import type { AgentId } from '@/types/content.types'
import type { ActivityRangeId } from '@/types/desktop.types'
import { siteTimeZone } from '@/utils/date.utils'
import { isRecord } from '@/utils/json.utils'
import { createCachedRequest } from '@/utils/request.utils'

type WakapiRanking = {
  name: string
  total_seconds: number
}

type WakapiCategory = {
  name: string
  percent: number
}

type WakapiAccount = 'owner' | AgentId

type WakapiCredential = {
  variable: string
  apiKey: unknown
}

type WakapiStats = {
  start: string
  end: string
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
const heatmapDays = 371
const agentDays = 30
const millisecondsPerDay = 86_400_000
const aiCategory = 'ai coding'

const credentials: Record<WakapiAccount, () => WakapiCredential> = {
  owner: () => ({ variable: 'WAKAPI_API_KEY', apiKey: import.meta.env.WAKAPI_API_KEY }),
  pepper: () => ({
    variable: 'WAKAPI_PEPPER_API_KEY',
    apiKey: import.meta.env.WAKAPI_PEPPER_API_KEY,
  }),
  lemon: () => ({
    variable: 'WAKAPI_LEMON_API_KEY',
    apiKey: import.meta.env.WAKAPI_LEMON_API_KEY,
  }),
}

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
    typeof value.end === 'string' &&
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

const getAuthorization = (account: WakapiAccount): string => {
  const { variable, apiKey } = credentials[account]()

  if (typeof apiKey !== 'string' || apiKey === '') {
    throw new Error(`${variable} is not set`)
  }

  return `Basic ${btoa(apiKey)}`
}

const getJson = async (path: string, account: WakapiAccount): Promise<unknown> => {
  const url = `${baseUrl}${path}`
  const response = await fetch(url, {
    headers: { Authorization: getAuthorization(account) },
    signal: AbortSignal.timeout(requestTimeoutMs),
  })

  if (!response.ok) {
    throw new Error(`Wakapi answered ${response.status} for ${url}`)
  }

  return response.json()
}

const getStats = async (range: string, account: WakapiAccount): Promise<WakapiStats> => {
  const body = await getJson(`/stats/${range}`, account)

  if (!isRecord(body) || !isWakapiStats(body.data)) {
    throw new Error(`Wakapi sent stats in an unexpected shape for ${range}`)
  }

  return body.data
}

const getSummaries = async (
  account: WakapiAccount,
  dayCount: number,
): Promise<readonly WakapiSummary[]> => {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: siteTimeZone })
  const now = Date.now()
  const start = formatter.format(now - (dayCount - 1) * millisecondsPerDay)
  const end = formatter.format(now)
  const body = await getJson(`/summaries?start=${start}&end=${end}`, account)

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

export const getCodingStats = createCachedRequest(async (): Promise<CodingStats> => {
  const [week, month, all, summaries] = await Promise.all([
    getStats(statsRanges.week, 'owner'),
    getStats(statsRanges.month, 'owner'),
    getStats(statsRanges.all, 'owner'),
    getSummaries('owner', heatmapDays),
  ])

  return {
    ranges: { week: toCodingRange(week), month: toCodingRange(month), all: toCodingRange(all) },
    days: summaries.map(toCodingDay),
    trackingSince: all.start.slice(0, 10),
  }
})

export const getAgentCoding = createCachedRequest(async (agent: AgentId): Promise<AgentCoding> => {
  const [all, summaries] = await Promise.all([
    getStats(statsRanges.all, agent),
    getSummaries(agent, agentDays),
  ])

  return {
    allSeconds: Math.round(all.total_seconds),
    days: summaries.map(toCodingDay),
    lastActiveAt: all.end,
  }
})
