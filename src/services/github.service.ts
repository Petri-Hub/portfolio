import type { AgentCommit } from '@/types/agent.types'
import type {
  GithubActivity,
  GithubCommit,
  GithubContribution,
  GithubProject,
  GithubRepository,
  OpenSourceItem,
  PullRequestCount,
} from '@/types/github.types'
import type { HeatLevel } from '@/types/heatmap.types'
import { isRecord } from '@/utils/json.utils'
import { createCachedRequest } from '@/utils/request.utils'

type GithubRepositoryResponse = {
  name: string
  description: string | null
  language: string | null
  pushed_at: string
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
      totalCommitContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`

/* The text of the profile page, the notebook, and tests made for someone else aren't shown. */
const notShown = /^petri-hub$|^notebook$|-technical-test$/i

const projectsQuery = `{
  user(login: "${owner}") {
    repositories(
      first: 100
      privacy: PUBLIC
      isFork: false
      ownerAffiliations: OWNER
      orderBy: { field: PUSHED_AT, direction: DESC }
    ) {
      nodes {
        name
        description
        createdAt
        pushedAt
        homepageUrl
        stargazerCount
        primaryLanguage { name }
        languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
          totalSize
          edges { size node { name } }
        }
        defaultBranchRef {
          target { ... on Commit { history { totalCount } } }
        }
      }
    }
  }
}`

/* A college assignment, and a game of chess played through issues. */
const notOpenSource: ReadonlySet<string> = new Set(['Bruno0405/Biblioteca', 'marcizhu/marcizhu'])

const openSourceFields = `
  number
  title
  url
  state
  createdAt
  repository { name url owner { login } }
`

/* The site's key gets no answer when both kinds are asked for in one search. */
const toOpenSourceSearch = (kind: 'pr' | 'issue'): string => `
  search(
    query: "author:${owner} -user:${owner} is:public is:${kind} sort:created-desc"
    type: ISSUE
    first: 100
  ) {
    nodes {
      __typename
      ... on PullRequest { ${openSourceFields} }
      ... on Issue { ${openSourceFields} }
    }
  }
`

const openSourceQuery = `{
  pulls: ${toOpenSourceSearch('pr')}
  issues: ${toOpenSourceSearch('issue')}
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
  totalCommits: number
  days: readonly GithubContribution[]
}> => {
  const body = await requestGithub(graphqlUrl, {
    method: 'POST',
    body: JSON.stringify({ query: contributionsQuery }),
  })
  const collection =
    isRecord(body) &&
    isRecord(body.data) &&
    isRecord(body.data.user) &&
    isRecord(body.data.user.contributionsCollection)
      ? body.data.user.contributionsCollection
      : undefined
  const calendar = collection?.contributionCalendar
  const totalCommits = collection?.totalCommitContributions

  if (!isGithubCalendar(calendar) || typeof totalCommits !== 'number') {
    throw new Error(`GitHub sent contributions in an unexpected shape from ${graphqlUrl}`)
  }

  return {
    totalContributions: calendar.totalContributions,
    totalCommits,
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

export const getAgentCommits = createCachedRequest(
  async (botLogin: string): Promise<readonly AgentCommit[]> => {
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
      .filter(
        ({ repository, commit }) =>
          !repository.private &&
          !notShown.test(repository.name) &&
          !commit.message.startsWith('Merge '),
      )
      .slice(0, agentCommitLimit)
      .map(toAgentCommit)
  },
)

const toRepository = (item: GithubRepositoryResponse): GithubRepository => {
  return {
    name: item.name,
    description: item.description ?? undefined,
    language: item.language ?? undefined,
    pushedAt: item.pushed_at,
    stars: item.stargazers_count,
  }
}

const getPublicRepositories = createCachedRequest(
  async (): Promise<readonly GithubRepository[]> => {
    const body = await requestGithub(publicRepositoriesUrl)

    if (!Array.isArray(body) || !body.every(isGithubRepositoryResponse)) {
      throw new Error(
        `GitHub sent repositories in an unexpected shape from ${publicRepositoriesUrl}`,
      )
    }

    return body.filter(({ name, fork }) => !fork && !notShown.test(name)).map(toRepository)
  },
)

export const getPublicRepositoryNames = async (): Promise<ReadonlySet<string>> => {
  const repositories = await getPublicRepositories()

  return new Set(repositories.map((repository) => repository.name))
}

export const getReadmeMarkdown = createCachedRequest(
  async (repository: string): Promise<string | undefined> => {
    const url = `${apiUrl}/repos/${owner}/${repository}/readme`
    const response = await sendGithub(url, undefined, 'application/vnd.github.raw+json')

    if (response.status === 404) {
      return undefined
    }

    if (!response.ok) {
      throw new Error(`GitHub answered ${response.status} for ${url}`)
    }

    return response.text()
  },
)

export const getGithubActivity = createCachedRequest(async (): Promise<GithubActivity> => {
  const [contributions, commits] = await Promise.all([getContributions(), getPortfolioCommits()])

  return { ...contributions, commits }
})

const isNamed = (value: unknown): value is { name: string } => {
  return isRecord(value) && typeof value.name === 'string'
}

const toGithubProject = (node: unknown): GithubProject | undefined => {
  if (
    !isRecord(node) ||
    typeof node.name !== 'string' ||
    typeof node.createdAt !== 'string' ||
    typeof node.pushedAt !== 'string'
  ) {
    throw new Error(`GitHub sent a repository in an unexpected shape from ${graphqlUrl}`)
  }

  if (notShown.test(node.name)) {
    return undefined
  }

  const languages = isRecord(node.languages) ? node.languages : {}
  const edges = Array.isArray(languages.edges) ? languages.edges : []
  const totalSize = typeof languages.totalSize === 'number' ? languages.totalSize : 0
  const target = isRecord(node.defaultBranchRef) ? node.defaultBranchRef.target : undefined
  const history = isRecord(target) && isRecord(target.history) ? target.history : {}

  return {
    name: node.name,
    description: typeof node.description === 'string' ? node.description : undefined,
    language: isNamed(node.primaryLanguage) ? node.primaryLanguage.name : undefined,
    createdAt: node.createdAt,
    pushedAt: node.pushedAt,
    homepage:
      typeof node.homepageUrl === 'string' && node.homepageUrl !== ''
        ? node.homepageUrl
        : undefined,
    stars: typeof node.stargazerCount === 'number' ? node.stargazerCount : 0,
    commitCount: typeof history.totalCount === 'number' ? history.totalCount : 0,
    languages: edges.flatMap((edge) =>
      isRecord(edge) && isNamed(edge.node) && typeof edge.size === 'number' && totalSize > 0
        ? [{ name: edge.node.name, share: edge.size / totalSize }]
        : [],
    ),
  }
}

/** Every public repository with its history, the last one touched first. */
export const getGithubProjects = createCachedRequest(
  async (): Promise<readonly GithubProject[]> => {
    const body = await requestGithub(graphqlUrl, {
      method: 'POST',
      body: JSON.stringify({ query: projectsQuery }),
    })
    const nodes =
      isRecord(body) &&
      isRecord(body.data) &&
      isRecord(body.data.user) &&
      isRecord(body.data.user.repositories)
        ? body.data.user.repositories.nodes
        : undefined

    if (!Array.isArray(nodes)) {
      throw new Error(`GitHub sent repositories in an unexpected shape from ${graphqlUrl}`)
    }

    return nodes.map(toGithubProject).filter((project) => project !== undefined)
  },
)

const itemStates: Record<string, OpenSourceItem['state']> = {
  OPEN: 'open',
  MERGED: 'merged',
  CLOSED: 'closed',
}

const toOpenSourceItem = (node: unknown): OpenSourceItem => {
  const repository = isRecord(node) ? node.repository : undefined
  const state =
    isRecord(node) && typeof node.state === 'string' ? itemStates[node.state] : undefined

  if (
    !isRecord(node) ||
    !isRecord(repository) ||
    !isRecord(repository.owner) ||
    !state ||
    typeof node.number !== 'number' ||
    typeof node.title !== 'string' ||
    typeof node.url !== 'string' ||
    typeof node.createdAt !== 'string' ||
    typeof repository.name !== 'string' ||
    typeof repository.url !== 'string' ||
    typeof repository.owner.login !== 'string'
  ) {
    throw new Error(`GitHub sent a contribution in an unexpected shape from ${graphqlUrl}`)
  }

  return {
    kind: node.__typename === 'PullRequest' ? 'pull' : 'issue',
    number: node.number,
    title: node.title,
    url: node.url,
    state,
    date: node.createdAt,
    repository: {
      name: repository.name,
      owner: repository.owner.login,
      url: repository.url,
    },
  }
}

/** The public pull requests and issues Petri opened in projects of other people, newest first. */
export const getOpenSourceItems = createCachedRequest(
  async (): Promise<readonly OpenSourceItem[]> => {
    const body = await requestGithub(graphqlUrl, {
      method: 'POST',
      body: JSON.stringify({ query: openSourceQuery }),
    })
    const data = isRecord(body) && isRecord(body.data) ? body.data : {}
    const pulls = isRecord(data.pulls) ? data.pulls.nodes : undefined
    const issues = isRecord(data.issues) ? data.issues.nodes : undefined

    if (!Array.isArray(pulls) || !Array.isArray(issues)) {
      throw new Error(`GitHub sent contributions in an unexpected shape from ${graphqlUrl}`)
    }

    return [...pulls, ...issues]
      .map(toOpenSourceItem)
      .toSorted((a, b) => b.date.localeCompare(a.date))
      .filter(({ repository }) => !notOpenSource.has(`${repository.owner}/${repository.name}`))
  },
)

const countPullRequests = async (query: string): Promise<number> => {
  const url = `${apiUrl}/search/issues?q=${encodeURIComponent(query)}&per_page=1`
  const body = await requestGithub(url)

  if (!isRecord(body) || typeof body.total_count !== 'number') {
    throw new Error(`GitHub sent pull requests in an unexpected shape from ${url}`)
  }

  return body.total_count
}

/** How many public pull requests an agent opened, and how many of them were merged. */
export const getAgentPullRequests = createCachedRequest(
  async (botLogin: string): Promise<PullRequestCount> => {
    const query = `author:app/${botLogin.replace('[bot]', '')} type:pr is:public`
    const [opened, merged] = await Promise.all([
      countPullRequests(query),
      countPullRequests(`${query} is:merged`),
    ])

    return { opened, merged }
  },
)

const mostParts = 26
const shortestPartMs = 86_400_000

/** How many commits a repository got in each part of its life, from the first day to the last change. */
export const getCommitHistory = createCachedRequest(
  async (
    repository: string,
    createdAt: string,
    pushedAt: string,
  ): Promise<readonly { date: string; value: number }[]> => {
    const end = Date.parse(pushedAt) + shortestPartMs
    const lifeMs = end - Date.parse(createdAt)
    const partCount = Math.min(mostParts, Math.max(1, Math.floor(lifeMs / shortestPartMs)))
    const partMs = lifeMs / partCount
    const starts = Array.from({ length: partCount }, (_, index) =>
      new Date(end - (partCount - index) * partMs).toISOString(),
    )
    const parts = starts.map((start, index) => {
      /* Some repositories were published after they already had commits. */
      const since = index === 0 ? '' : `since: "${start}", `
      const until = starts[index + 1] ?? new Date(end).toISOString()

      return `p${index}: history(${since}until: "${until}") { totalCount }`
    })
    const query = `{
      repository(owner: "${owner}", name: "${repository}") {
        defaultBranchRef { target { ... on Commit { ${parts.join(' ')} } } }
      }
    }`
    const body = await requestGithub(graphqlUrl, {
      method: 'POST',
      body: JSON.stringify({ query }),
    })
    const target =
      isRecord(body) &&
      isRecord(body.data) &&
      isRecord(body.data.repository) &&
      isRecord(body.data.repository.defaultBranchRef)
        ? body.data.repository.defaultBranchRef.target
        : undefined

    if (!isRecord(target)) {
      throw new Error(`GitHub sent the commits of ${repository} in an unexpected shape`)
    }

    return starts.map((date, index) => {
      const part = target[`p${index}`]

      return {
        date: date.slice(0, 10),
        value: isRecord(part) && typeof part.totalCount === 'number' ? part.totalCount : 0,
      }
    })
  },
)
