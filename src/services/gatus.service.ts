import type { LabServiceStatus, LabStatus } from '@/types/lab.types'
import { isRecord } from '@/utils/json.utils'

type GatusResult = {
  success: boolean
  duration: number
}

type GatusEndpoint = {
  name: string
  results: readonly GatusResult[]
}

const statusesUrl = 'https://lab-health.petri.zip/api/v1/endpoints/statuses'
const requestTimeoutMs = 5000
const nanosecondsPerMillisecond = 1_000_000

const isGatusResult = (value: unknown): value is GatusResult => {
  return isRecord(value) && typeof value.success === 'boolean' && typeof value.duration === 'number'
}

const isGatusEndpoint = (value: unknown): value is GatusEndpoint => {
  return (
    isRecord(value) &&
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

export const getLabStatus = async (): Promise<LabStatus> => {
  const response = await fetch(statusesUrl, { signal: AbortSignal.timeout(requestTimeoutMs) })

  if (!response.ok) {
    throw new Error(`Gatus answered ${response.status} for ${statusesUrl}`)
  }

  const body: unknown = await response.json()

  if (!Array.isArray(body) || !body.every(isGatusEndpoint)) {
    throw new Error(`Gatus sent statuses in an unexpected shape from ${statusesUrl}`)
  }

  return { services: body.map(toLabServiceStatus) }
}
