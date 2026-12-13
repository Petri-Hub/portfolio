import type { GithubActivity, GithubCommit, GithubContribution } from '@/types/github.types'
import type { HeatLevel } from '@/types/heatmap.types'
import { isRecord } from '@/utils/json.utils'

type GithubRepository = {
  name: string
}

type GithubCommitResponse = {
  sha: string
  commit: { message: string; author: { date: string } }
}

type GithubCalendarDay = {
  date: string
  contributionCount: number
  contributionLevel: string
}

type GithubCalendar = {
  totalContributions: number
  weeks: readonly { contributionDays: readonly GithubCalendarDay[] }[]
}

const apiUrl = 'https://api.github.com'
const owner = 'Petri-Hub'
const publicRepositoriesUrl = `${apiUrl}/users/${owner}/repos?type=owner&per_page=100`
const portfolioCommitsUrl = `${apiUrl}/repos/${owner}/portfolio/commits?per_page=30`
const graphqlUrl = `${apiUrl}/graphql`
const requestTimeoutMs = 10000

const contributionsQuery = `{
  user(login: "${owner}") {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`

const heatLevels: Record<string, HeatLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

const isGithubRepository = (value: unknown): value is GithubRepository => {
  return isRecord(value) && typeof value.name === 'string'
}

const isGithubCommitResponse = (value: unknown): value is GithubCommitResponse => {
  return (
    isRecord(value) &&
    typeof value.sha === 'string' &&
    isRecord(value.commit) &&
    typeof value.commit.message === 'string' &&
    isRecord(value.commit.author) &&
    typeof value.commit.author.date === 'string'
  )
}

const isCalendarDay = (value: unknown): value is GithubCalendarDay => {
  return (
    isRecord(value) &&
    typeof value.date === 'string' &&
    typeof value.contributionCount === 'number' &&
    typeof value.contributionLevel === 'string' &&
    Object.hasOwn(heatLevels, value.contributionLevel)
  )
}

const isGithubCalendar = (value: unknown): value is GithubCalendar => {
  return (
    isRecord(value) &&
    typeof value.totalContributions === 'number' &&
    Array.isArray(value.weeks) &&
    value.weeks.every(
      (week) =>
        isRecord(week) &&
        Array.isArray(week.contributionDays) &&
        week.contributionDays.every(isCalendarDay),
    )
  )
}

const requestGithub = async (url: string, init?: RequestInit): Promise<unknown> => {
  const token = import.meta.env.GITHUB_TOKEN

  if (typeof token !== 'string' || token === '') {
    throw new Error('GITHUB_TOKEN is not set')
  }

  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
    signal: AbortSignal.timeout(requestTimeoutMs),
  })

  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status} for ${url}`)
  }

  return response.json()
}

const toCommit = (item: GithubCommitResponse): GithubCommit => {
  return {
    sha: item.sha.slice(0, 7),
    message: item.commit.message.split('\n')[0] ?? '',
    date: item.commit.author.date,
  }
}

const getContributions = async (): Promise<{
  totalContributions: number
  days: readonly GithubContribution[]
}> => {
  const body = await requestGithub(graphqlUrl, {
    method: 'POST',
    body: JSON.stringify({ query: contributionsQuery }),
  })
  const calendar =
    isRecord(body) &&
    isRecord(body.data) &&
    isRecord(body.data.user) &&
    isRecord(body.data.user.contributionsCollection)
      ? body.data.user.contributionsCollection.contributionCalendar
      : undefined

  if (!isGithubCalendar(calendar)) {
    throw new Error(`GitHub sent contributions in an unexpected shape from ${graphqlUrl}`)
  }

  return {
    totalContributions: calendar.totalContributions,
    days: calendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: heatLevels[day.contributionLevel] ?? 0,
      })),
    ),
  }
}

const getPortfolioCommits = async (): Promise<readonly GithubCommit[]> => {
  const body = await requestGithub(portfolioCommitsUrl)

  if (!Array.isArray(body) || !body.every(isGithubCommitResponse)) {
    throw new Error(`GitHub sent commits in an unexpected shape from ${portfolioCommitsUrl}`)
  }

  return body.map(toCommit).filter((commit) => !commit.message.startsWith('Merge '))
}

export const getPublicRepositoryNames = async (): Promise<ReadonlySet<string>> => {
  const body = await requestGithub(publicRepositoriesUrl)

  if (!Array.isArray(body) || !body.every(isGithubRepository)) {
    throw new Error(`GitHub sent repositories in an unexpected shape from ${publicRepositoriesUrl}`)
  }

  return new Set(body.map((repository) => repository.name))
}

export const getGithubActivity = async (): Promise<GithubActivity> => {
  const [contributions, commits] = await Promise.all([getContributions(), getPortfolioCommits()])

  return { ...contributions, commits }
}
