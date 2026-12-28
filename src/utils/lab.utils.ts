import type { Strings } from '@/types/i18n.types'
import type { LabCheckState, LabServiceStatus, LabServiceView, LabStatus } from '@/types/lab.types'
import { isRecord } from './json.utils'
import { fillTemplate } from './text.utils'

export const labStatusEvent = 'lab-status'

const labCheckCount = 50

const emptyValue = '–'

const isLabServiceStatus = (value: unknown): value is LabServiceStatus => {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    typeof value.isUp === 'boolean' &&
    typeof value.latencyMs === 'number' &&
    Array.isArray(value.checks) &&
    value.checks.every((check) => typeof check === 'boolean')
  )
}

export const isLabStatus = (value: unknown): value is LabStatus => {
  return (
    isRecord(value) && Array.isArray(value.services) && value.services.every(isLabServiceStatus)
  )
}

const requestTimeoutMs = 5000

/** Asks this site for the homelab's status from the browser, and gives nothing when it can't. */
export const requestLabStatus = async (endpoint: string): Promise<LabStatus | undefined> => {
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(requestTimeoutMs) })
    const body: unknown = response.ok ? await response.json() : undefined

    return isLabStatus(body) ? body : undefined
  } catch {
    return undefined
  }
}

export const countServicesUp = (status: LabStatus): number => {
  return status.services.filter((service) => service.isUp).length
}

const toCheckState = (check: boolean): LabCheckState => (check ? 'up' : 'down')

const getRecentChecks = (checks: readonly boolean[]): readonly LabCheckState[] => {
  const states = checks.slice(-labCheckCount).map(toCheckState)
  const missing = Array.from({ length: labCheckCount - states.length }, (): LabCheckState => {
    return 'unknown'
  })

  return [...missing, ...states]
}

/** Each of the last rounds of checks, down when any service failed it. */
export const getCheckRounds = (status: LabStatus | undefined): readonly LabCheckState[] => {
  const services = status?.services.map(({ checks }) => getRecentChecks(checks)) ?? []

  return Array.from({ length: labCheckCount }, (_, round) => {
    const states = services.map((checks) => checks[round] ?? 'unknown')

    return states.includes('down') ? 'down' : states.includes('up') ? 'up' : 'unknown'
  })
}

export const toServiceView = (
  service: LabServiceStatus | undefined,
  labels: Pick<Strings['activity']['lab'], 'downLabel' | 'checksLabelTemplate'>,
): LabServiceView => {
  if (!service) {
    return {
      state: 'unknown',
      checks: getRecentChecks([]),
      uptime: emptyValue,
      latency: emptyValue,
      checksLabel: '',
    }
  }

  const recent = service.checks.slice(-labCheckCount)
  const passed = recent.filter(Boolean).length
  const uptimePercent = recent.length > 0 ? Math.round((passed / recent.length) * 1000) / 10 : 0

  return {
    state: toCheckState(service.isUp),
    checks: getRecentChecks(service.checks),
    uptime: `${uptimePercent}%`,
    latency: service.isUp ? `${service.latencyMs} ms` : labels.downLabel,
    checksLabel: fillTemplate(labels.checksLabelTemplate, {
      uptime: uptimePercent,
      count: recent.length,
    }),
  }
}
