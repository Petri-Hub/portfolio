export type AppId =
  | 'readme'
  | 'resume'
  | 'experience'
  | 'projects'
  | 'stack'
  | 'contact'
  | 'activity'
  | 'lab'
  | 'agents'
  | 'blog'
  | 'terminal'
  | 'trash'
  | 'about'

export type ActivityRangeId = 'week' | 'month' | 'all'

export type IconId =
  | 'readme'
  | 'resume'
  | 'work'
  | 'folder'
  | 'cap'
  | 'star'
  | 'apps'
  | 'mail'
  | 'activity'
  | 'server'
  | 'bot'
  | 'pen'
  | 'term'
  | 'trash'
  | 'info'
  | 'search'
  | 'sun'
  | 'moon'
  | 'x'
  | 'out'
  | 'copy'
  | 'back'
  | 'reload'
  | 'rss'
  | 'check'
  | 'database'

export type DesktopApp = {
  id: AppId
  slug: string
  icon: IconId
  searchKeywords?: readonly string[]
}
