import type { JobRecord, ProjectRecord } from '@/types/content.types'
import type { Strings } from '@/types/i18n.types'

const matchesTechnology = (candidate: string, target: string): boolean => {
  const head = target.split(' ')[0] ?? target

  return candidate === target || candidate === head || candidate.startsWith(`${head} `)
}

export const formatTechnologyUsage = (
  label: string,
  jobs: readonly JobRecord[],
  projects: readonly ProjectRecord[],
  strings: Strings['stack'],
): string => {
  const organizations = jobs
    .filter((job) => job.stack.some((item) => matchesTechnology(item.label, label)))
    .map((job) => job.organization)

  const projectIds = projects
    .filter((project) => project.stack.some((item) => matchesTechnology(item.label, label)))
    .map((project) => project.id)

  const parts = [
    organizations.length > 0
      ? strings.usedAtTemplate.replace(
          '{organizations}',
          organizations.join(` ${strings.usedAnd} `),
        )
      : '',
    projectIds.length > 0
      ? strings.usedInTemplate.replace('{projects}', projectIds.join(', '))
      : '',
  ].filter(Boolean)

  const where = parts.join(', ') || strings.usedFallback

  return strings.usedTemplate.replace('{where}', where)
}
