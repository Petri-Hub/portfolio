import type { HeatLevel } from './heatmap.types'

export type GithubContribution = {
  date: string
  count: number
  level: HeatLevel
}

export type GithubCommit = {
  sha: string
  message: string
  date: string
}

export type GithubActivity = {
  totalContributions: number
  days: readonly GithubContribution[]
  commits: readonly GithubCommit[]
}

export type GithubRepository = {
  name: string
  description?: string
  language?: string
  pushedAt: string
  topics: readonly string[]
  stars: number
}
