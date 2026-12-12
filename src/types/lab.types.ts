export type LabServiceStatus = {
  name: string
  isUp: boolean
  latencyMs: number
  checks: readonly boolean[]
}

export type LabStatus = {
  services: readonly LabServiceStatus[]
}

export type LabCheckState = 'up' | 'down' | 'unknown'

export type LabServiceView = {
  state: LabCheckState
  checks: readonly LabCheckState[]
  uptime: string
  latency: string
  checksLabel: string
}
