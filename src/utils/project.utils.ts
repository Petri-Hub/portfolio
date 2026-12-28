const leadingEmoji = /^\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*/u

export const getRepositoryEmoji = (description: string | undefined): string | undefined => {
  return description?.match(leadingEmoji)?.[0]
}

/** Where the page of a repository is. */
export const getProjectPath = (repository: string): string => `projects/${repository}`
