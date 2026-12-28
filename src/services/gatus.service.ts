import type { LabServiceHistory, LabServiceStatus, LabStatus } from '@/types/lab.types'
import { isRecord } from '@/utils/json.utils'
import { createCachedRequest } from '@/utils/request.utils'

type GatusResult = {
  success: boolean
  duration: number
}

type GatusEndpoint = {
  key: string
  name: string
  results: readonly GatusResult[]
}

const endpointsUrl = 'https://lab-health.petri.zip/api/v1/endpoints'
const statusesUrl = `${endpointsUrl}/statuses`
const hoursPerDay = 24
const requestTimeoutMs = 5000
const nanosecondsPerMillisecond = 1_000_000

const isGatusResult = (value: unknown): value is GatusResult => {
  return isRecord(value) && typeof value.success === 'boolean' && typeof value.duration === 'number'
}

const isGatusEndpoint = (value: unknown): value is GatusEndpoint => {
  return (
    isRecord(value) &&
    typeof value.key === 'string' &&
    typeof value.name === 'string' &&
    Array.isArray(value.results) &&
    value.results.every(isGatusResult)
  )
}

const toLabServiceStatus = (endpoint: GatusEndpoint): LabServiceStatus => {
  const latest = endpoint.results.at(-1)

  return {
    name: endpoint.name,
    isUp: latest?.success ?? false,
    latencyMs: Math.round((latest?.duration ?? 0) / nanosecondsPerMillisecond),
    checks: endpoint.results.map((result) => result.success),
  }
}

const requestGatus = async (url: string): Promise<unknown> => {
  const response = await fetch(url, { signal: AbortSignal.timeout(requestTimeoutMs) })

  if (!response.ok) {
    throw new Error(`Gatus answered ${response.status} for ${url}`)
  }

  return response.json()
}

const getEndpoints = async (): Promise<readonly GatusEndpoint[]> => {
  const body = await requestGatus(statusesUrl)

  if (!Array.isArray(body) || !body.every(isGatusEndpoint)) {
    throw new Error(`Gatus sent statuses in an unexpected shape from ${statusesUrl}`)
  }

  return body
}

const getServiceHistory = async ({ key, name }: GatusEndpoint): Promise<LabServiceHistory> => {
  const [uptime, replies] = await Promise.all([
    requestGatus(`${endpointsUrl}/${key}/uptimes/30d`),
    requestGatus(`${endpointsUrl}/${key}/response-times/24h/history`),
  ])

  if (
    !isRecord(replies) ||
    !Array.isArray(replies.timestamps) ||
    !Array.isArray(replies.values) ||
    typeof uptime !== 'number'
  ) {
    throw new Error(`Gatus sent the history of ${name} in an unexpected shape`)
  }

  const { values } = replies

  return {
    name,
    uptime,
    hours: replies.timestamps
      .map((at, index) => ({ at: Number(at), latencyMs: Number(values[index]) }))
      .slice(-hoursPerDay),
  }
}

export const getLabStatus = async (): Promise<LabStatus> => {
  return { services: (await getEndpoints()).map(toLabServiceStatus) }
}

export const getLabHistory = createCachedRequest(
  async (): Promise<readonly LabServiceHistory[]> => {
    return Promise.all((await getEndpoints()).map(getServiceHistory))
  },
)
