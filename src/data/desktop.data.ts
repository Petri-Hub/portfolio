import type { AppId, DesktopApp } from '@/types/desktop.types'

export const desktopApps: Record<AppId, DesktopApp> = {
  readme: {
    id: 'readme',
    slug: '',
    icon: 'readme',
  },
  resume: {
    id: 'resume',
    slug: 'resume',
    icon: 'resume',
    searchKeywords: ['cv', 'resume', 'curriculum', 'currículo', 'hire', 'pdf'],
  },
  experience: {
    id: 'experience',
    slug: 'experience',
    icon: 'work',
  },
  projects: {
    id: 'projects',
    slug: 'projects',
    icon: 'folder',
  },
  stack: {
    id: 'stack',
    slug: 'stack',
    icon: 'apps',
  },
  contact: {
    id: 'contact',
    slug: 'contact',
    icon: 'mail',
  },
  activity: {
    id: 'activity',
    slug: 'activity',
    icon: 'activity',
  },
  lab: {
    id: 'lab',
    slug: 'activity',
    icon: 'server',
    searchKeywords: ['lab', 'server', 'servidor', 'status', 'uptime'],
  },
  agents: {
    id: 'agents',
    slug: 'activity',
    icon: 'bot',
    searchKeywords: ['pepper', 'lemon', 'bots', 'agentes'],
  },
  blog: {
    id: 'blog',
    slug: 'blog',
    icon: 'pen',
    searchKeywords: ['plog', 'posts', 'rss', 'writing', 'artigos'],
  },
  terminal: {
    id: 'terminal',
    slug: 'terminal',
    icon: 'term',
  },
  trash: {
    id: 'trash',
    slug: 'trash',
    icon: 'trash',
  },
  about: {
    id: 'about',
    slug: 'about',
    icon: 'info',
  },
}
