import type { AgentCommit } from '@/types/agent.types'
import type {
  GithubActivity,
  GithubCommit,
  GithubContribution,
  GithubRepository,
} from '@/types/github.types'
import type { HeatLevel } from '@/types/heatmap.types'
import { isRecord } from '@/utils/json.utils'

type GithubRepositoryResponse = {
  name: string
  description: string | null
  language: string | null
  pushed_at: string
  topics?: readonly string[]
  stargazers_count: number
  fork: boolean
}

type GithubCommitResponse = {
  sha: string
  commit: { message: string; author: { date: string } }
}

type GithubCommitSearchItem = GithubCommitResponse & {
  html_url: string
  repository: { name: string; private: boolean }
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
const publicRepositoriesUrl = `${apiUrl}/users/${owner}/repos?type=owner&sort=pushed&per_page=100`
const portfolioCommitsUrl = `${apiUrl}/repos/${owner}/portfolio/commits?per_page=30`
const graphqlUrl = `${apiUrl}/graphql`
const agentCommitLimit = 5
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

const isGithubRepositoryResponse = (value: unknown): value is GithubRepositoryResponse => {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    (typeof value.description === 'string' || value.description === null) &&
    (typeof value.language === 'string' || value.language === null) &&
    typeof value.pushed_at === 'string' &&
    (value.topics === undefined || Array.isArray(value.topics)) &&
    typeof value.stargazers_count === 'number' &&
    typeof value.fork === 'boolean'
  )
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

const isGithubCommitSearchItem = (value: unknown): value is GithubCommitSearchItem => {
  return (
    isRecord(value) &&
    typeof value.html_url === 'string' &&
    isRecord(value.repository) &&
    typeof value.repository.name === 'string' &&
    typeof value.repository.private === 'boolean' &&
    isGithubCommitResponse(value)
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

const sendGithub = async (url: string, init?: RequestInit, accept?: string): Promise<Response> => {
  const token = import.meta.env.GITHUB_TOKEN

  if (typeof token !== 'string' || token === '') {
    throw new Error('GITHUB_TOKEN is not set')
  }

  return fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Accept: accept ?? 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
    signal: AbortSignal.timeout(requestTimeoutMs),
  })
}

const requestGithub = async (url: string, init?: RequestInit): Promise<unknown> => {
  const response = await sendGithub(url, init)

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

const toAgentCommit = (item: GithubCommitSearchItem): AgentCommit => {
  return { ...toCommit(item), repository: item.repository.name, url: item.html_url }
}

export const getAgentCommits = async (botLogin: string): Promise<readonly AgentCommit[]> => {
  const query = encodeURIComponent(`author:${botLogin}`)
  const url = `${apiUrl}/search/commits?q=${query}&sort=author-date&order=desc&per_page=30`
  const body = await requestGithub(url)

  if (
    !isRecord(body) ||
    !Array.isArray(body.items) ||
    !body.items.every(isGithubCommitSearchItem)
  ) {
    throw new Error(`GitHub sent agent commits in an unexpected shape from ${url}`)
  }

  return body.items
    .filter((item) => !item.repository.private && !item.commit.message.startsWith('Merge '))
    .slice(0, agentCommitLimit)
    .map(toAgentCommit)
}

const toRepository = (item: GithubRepositoryResponse): GithubRepository => {
  return {
    name: item.name,
    description: item.description ?? undefined,
    language: item.language ?? undefined,
    pushedAt: item.pushed_at,
    topics: item.topics ?? [],
    stars: item.stargazers_count,
  }
}

export const getPublicRepositories = async (): Promise<readonly GithubRepository[]> => {
  const body = await requestGithub(publicRepositoriesUrl)

  if (!Array.isArray(body) || !body.every(isGithubRepositoryResponse)) {
    throw new Error(`GitHub sent repositories in an unexpected shape from ${publicRepositoriesUrl}`)
  }

  return body.filter((repository) => !repository.fork).map(toRepository)
}

export const getPublicRepositoryNames = async (): Promise<ReadonlySet<string>> => {
  const repositories = await getPublicRepositories()

  return new Set(repositories.map((repository) => repository.name))
}

const readmeRequests = new Map<string, Promise<string | undefined>>()

const requestReadme = async (repository: string): Promise<string | undefined> => {
  const url = `${apiUrl}/repos/${owner}/${repository}/readme`
  const response = await sendGithub(url, undefined, 'application/vnd.github.raw+json')

  if (response.status === 404) {
    return undefined
  }

  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status} for ${url}`)
  }

  return response.text()
}

export const getReadmeMarkdown = (repository: string): Promise<string | undefined> => {
  const cached = readmeRequests.get(repository)

  if (cached) {
    return cached
  }

  const request = requestReadme(repository)
  readmeRequests.set(repository, request)

  return request
}

export const getGithubActivity = async (): Promise<GithubActivity> => {
  const [contributions, commits] = await Promise.all([getContributions(), getPortfolioCommits()])

  return { ...contributions, commits }
}
