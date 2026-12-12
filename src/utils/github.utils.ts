import type { GithubContribution } from '@/types/github.types'
import type { HeatEntry } from '@/types/heatmap.types'
import { formatShortDate } from '@/utils/date.utils'

export type CommitSummary = {
  type?: string
  scope?: string
  text: string
}

const conventionalCommit = /^(\w+)(\([^)]+\))?!?:\s*(.*)$/

export const getActiveContributionDays = (
  days: readonly GithubContribution[],
): readonly GithubContribution[] => {
  return days.filter((day) => day.count > 0)
}

export const getLongestStreak = (days: readonly GithubContribution[]): number => {
  let longest = 0
  let current = 0

  for (const day of days) {
    current = day.count > 0 ? current + 1 : 0
    longest = Math.max(longest, current)
  }

  return longest
}

export const getBusiestDay = (
  days: readonly GithubContribution[],
): GithubContribution | undefined => {
  return days.reduce<GithubContribution | undefined>((busiest, day) => {
    return busiest === undefined || day.count > busiest.count ? day : busiest
  }, undefined)
}

export const toContributionHeatEntries = (
  days: readonly GithubContribution[],
  tag: string,
): readonly HeatEntry[] => {
  return days.map((day) => ({
    date: day.date,
    level: day.level,
    title: `${formatShortDate(day.date, tag)}: ${day.count}`,
  }))
}

export const toCommitSummary = (message: string): CommitSummary => {
  const match = conventionalCommit.exec(message)

  if (!match) {
    return { text: message }
  }

  return { type: match[1], scope: match[2], text: match[3] ?? '' }
}
