import type { AppId, DesktopApp } from '@/types/desktop.types'

export const desktopApps: Record<AppId, DesktopApp> = {
  readme: {
    id: 'readme',
    slug: '',
    icon: 'readme',
    size: [762, 900],
  },
  resume: {
    id: 'resume',
    slug: 'resume',
    icon: 'resume',
    size: [820, 860],
    searchKeywords: ['cv', 'resume', 'curriculum', 'currículo', 'hire', 'pdf'],
  },
  experience: {
    id: 'experience',
    slug: 'experience',
    icon: 'work',
    size: [940, 700],
  },
  projects: {
    id: 'projects',
    slug: 'projects',
    icon: 'folder',
    size: [1040, 620],
  },
  stack: {
    id: 'stack',
    slug: 'stack',
    icon: 'apps',
    size: [760, 640],
  },
  contact: {
    id: 'contact',
    slug: 'contact',
    icon: 'mail',
    size: [860, 560],
  },
  activity: {
    id: 'activity',
    slug: 'activity',
    icon: 'activity',
    size: [980, 720],
  },
  lab: {
    id: 'lab',
    slug: 'activity',
    icon: 'server',
    size: [980, 720],
    aliasOf: { app: 'activity', tab: 'lab' },
    searchKeywords: ['lab', 'server', 'servidor', 'status', 'uptime'],
  },
  agents: {
    id: 'agents',
    slug: 'activity',
    icon: 'bot',
    size: [980, 720],
    aliasOf: { app: 'activity', tab: 'agents' },
    searchKeywords: ['pepper', 'lemon', 'bots', 'agentes'],
  },
  blog: {
    id: 'blog',
    slug: 'blog',
    icon: 'pen',
    size: [1180, 740],
    searchKeywords: ['plog', 'posts', 'rss', 'writing', 'artigos'],
  },
  terminal: {
    id: 'terminal',
    slug: 'terminal',
    icon: 'term',
    size: [700, 460],
  },
  trash: {
    id: 'trash',
    slug: 'trash',
    icon: 'trash',
    size: [960, 620],
  },
  about: {
    id: 'about',
    slug: 'about',
    icon: 'info',
    size: [640, 480],
  },
}

export const leftRailApps: readonly AppId[] = [
  'readme',
  'resume',
  'experience',
  'projects',
  'stack',
  'contact',
]

export const rightRailApps: readonly AppId[] = [
  'activity',
  'lab',
  'agents',
  'blog',
  'terminal',
  'trash',
]

export const mobilePrimaryApps: readonly AppId[] = ['readme', 'experience', 'resume', 'contact']

export const mobileSecondaryApps: readonly AppId[] = [
  'projects',
  'stack',
  'activity',
  'blog',
  'agents',
  'terminal',
  'trash',
  'about',
]
