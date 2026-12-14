import type { CodingDay } from './coding.types'
import type { AgentRecord } from './content.types'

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

export type AgentActivity = {
  agent: AgentRecord
  coding?: AgentCoding
  commits?: readonly AgentCommit[]
}
