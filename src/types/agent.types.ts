import type { CodingDay } from './coding.types'

export type AgentCommit = {
  sha: string
  message: string
  date: string
  repository: string
  url: string
}

export type AgentCoding = {
  allSeconds: number
  days: readonly CodingDay[]
  lastActiveAt: string
}
