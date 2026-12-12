import { isRecord } from '@/utils/json.utils'

type GithubRepository = {
  name: string
}

const publicRepositoriesUrl = 'https://api.github.com/users/Petri-Hub/repos?type=owner&per_page=100'
const requestTimeoutMs = 10000

const isGithubRepository = (value: unknown): value is GithubRepository => {
  return isRecord(value) && typeof value.name === 'string'
}

export const getPublicRepositoryNames = async (): Promise<ReadonlySet<string>> => {
  const token = import.meta.env.GITHUB_TOKEN

  if (typeof token !== 'string' || token === '') {
    throw new Error('GITHUB_TOKEN is not set')
  }

  const response = await fetch(publicRepositoriesUrl, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
    signal: AbortSignal.timeout(requestTimeoutMs),
  })

  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status} for ${publicRepositoriesUrl}`)
  }

  const body: unknown = await response.json()

  if (!Array.isArray(body) || !body.every(isGithubRepository)) {
    throw new Error(`GitHub sent repositories in an unexpected shape from ${publicRepositoriesUrl}`)
  }

  return new Set(body.map((repository) => repository.name))
}
