export type LabServiceStatus = {
  name: string
  isUp: boolean
  latencyMs: number
  checks: readonly boolean[]
}

/** How a service went lately, read from the monitor when the site is built. */
export type LabServiceHistory = {
  name: string
  /** From 0 to 1, over the last 30 days. */
  uptime: number
  /** The average reply of each of the last 24 hours, in milliseconds. */
  hours: readonly { at: number; latencyMs: number }[]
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
