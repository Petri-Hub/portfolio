import type { Strings } from '@/types/i18n.types'
import type { LabCheckState, LabServiceStatus, LabServiceView, LabStatus } from '@/types/lab.types'
import { isRecord } from './json.utils'
import { fillTemplate } from './text.utils'

export const labStatusEvent = 'lab-status'

export const labCheckCount = 50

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
