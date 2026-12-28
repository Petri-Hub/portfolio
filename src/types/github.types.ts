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
  /** The public commits among the contributions. */
  totalCommits: number
  days: readonly GithubContribution[]
  commits: readonly GithubCommit[]
}

export type GithubRepository = {
  name: string
  description?: string
  language?: string
  pushedAt: string
  stars: number
}

/** A repository with what its history says about it. */
export type GithubProject = GithubRepository & {
  createdAt: string
  homepage?: string
  commitCount: number
  /** From 0 to 1, the most used first. */
  languages: readonly { name: string; share: number }[]
}

export type PullRequestCount = { opened: number; merged: number }

/** A pull request or an issue in a project of someone else. */
export type OpenSourceItem = {
  kind: 'pull' | 'issue'
  number: number
  title: string
  url: string
  state: 'open' | 'merged' | 'closed'
  date: string
  repository: { name: string; owner: string; url: string }
}
