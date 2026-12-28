import type { TrashGroupId, TrashRecord } from '@/types/content.types'

export const trashGroups: readonly TrashGroupId[] = ['designs', 'projects', 'tools']

export const trashItems: readonly TrashRecord[] = [
  { id: 'nextjs', name: 'portfolio-nextjs', group: 'designs' },
  { id: 'redesigns', name: 'redesigns-v1-v3.zip', group: 'designs' },
  { id: 'terrariaform', name: 'terrariaform', group: 'projects' },
  { id: 'search', name: 'search-engine-from-scratch', group: 'projects' },
  { id: 'jarvis', name: 'jarvis', group: 'projects' },
  { id: 'glsl', name: 'shaders-talk.key', group: 'projects' },
  { id: 'jquery', name: 'jquery.min.js', group: 'tools' },
  { id: 'grunt', name: 'Gruntfile.js', group: 'tools' },
  { id: 'php', name: 'index.php', group: 'tools' },
  { id: 'vscode', name: 'VS Code.app', group: 'tools' },
  { id: 'segfault', name: 'core.dump', group: 'tools' },
]
