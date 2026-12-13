export type ProjectView = 'featured' | 'all'

export type ReadmeResult =
  { status: 'ready'; html: string } | { status: 'missing' } | { status: 'failed' }
