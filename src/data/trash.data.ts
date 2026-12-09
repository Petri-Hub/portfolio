import type { TrashGroupId, TrashRecord } from '@/types/content.types'

export const trashGroups: readonly TrashGroupId[] = ['designs', 'projects', 'tools']

export const trashItems: readonly TrashRecord[] = [
  { id: 'nextjs', name: 'portfolio-nextjs', kind: 'folder', group: 'designs' },
  { id: 'redesigns', name: 'redesigns-v1-v3.zip', kind: 'zip', group: 'designs' },
  { id: 'terrariaform', name: 'terrariaform', kind: 'folder', group: 'projects' },
  { id: 'search', name: 'search-engine-from-scratch', kind: 'folder', group: 'projects' },
  { id: 'jarvis', name: 'jarvis', kind: 'folder', group: 'projects' },
  { id: 'javacert', name: 'java-certification.pdf', kind: 'pdf', group: 'projects' },
  { id: 'glsl', name: 'shaders-talk.key', kind: 'slides', group: 'projects' },
  { id: 'jquery', name: 'jquery.min.js', kind: 'js', group: 'tools' },
  { id: 'grunt', name: 'Gruntfile.js', kind: 'js', group: 'tools' },
  { id: 'php', name: 'index.php', kind: 'php', group: 'tools' },
  { id: 'vscode', name: 'VS Code.app', kind: 'app', group: 'tools' },
  { id: 'segfault', name: 'core.dump', kind: 'core', group: 'tools' },
]
