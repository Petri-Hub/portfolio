const leadingEmoji = /^\p{Extended_Pictographic}\uFE0F?/u

export const getRepositoryEmoji = (description: string | undefined): string | undefined => {
  return description?.match(leadingEmoji)?.[0]
}
