import type { LabServiceStatus, LabStatus } from '@/types/lab.types'
import { isRecord } from './json.utils'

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
