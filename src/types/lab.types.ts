export type LabServiceStatus = {
  name: string
  isUp: boolean
  latencyMs: number
  checks: readonly boolean[]
}

export type LabStatus = {
  services: readonly LabServiceStatus[]
}
