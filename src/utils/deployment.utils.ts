/** Where a page asks for the homelab's status. Only Vercel and the dev server answer it. */
export const getLabEndpoint = (): string | undefined => {
  return import.meta.env.DEV || process.env.VERCEL === '1' ? '/api/lab' : undefined
}
