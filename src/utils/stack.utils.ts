import type { JobRecord, ProjectRecord, StackGroup } from '@/types/content.types'

const matchesTechnology = (candidate: string, target: string): boolean => {
  const head = target.split(' ')[0] ?? target

  return candidate === target || candidate === head || candidate.startsWith(`${head} `)
}

export const getStackLabel = (label: string, groups: readonly StackGroup[]): string | undefined => {
  const labels = groups.flatMap(({ items }) => items.map((item) => item.label))

  return (
    labels.find((target) => target === label) ??
    labels.find((target) => matchesTechnology(label, target))
  )
}

export const countTechnologyUses = (
  label: string,
  jobs: readonly JobRecord[],
  projects: readonly ProjectRecord[],
): number => {
  return [...jobs, ...projects].filter(({ stack }) =>
    stack.some((item) => matchesTechnology(item.label, label)),
  ).length
}
