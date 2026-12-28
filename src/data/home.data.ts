import type {
  JobId,
  JobPartGroupId,
  JobPartId,
  PortalQuestionId,
  ProjectId,
  DocsAppId,
  DocsSectionId,
  WrittenAgentId,
} from '@/types/content.types'

type JobStory = {
  id: JobId
  /** What the job was made of, in the order it is told. */
  groups: readonly { id: JobPartGroupId; parts: readonly JobPartId[] }[]
}

export const jobStories: readonly JobStory[] = [
  {
    id: 'globals',
    groups: [
      { id: 'built', parts: ['services', 'providers', 'anticipation', 'whitelabel'] },
      { id: 'running', parts: ['incidents', 'infrastructure', 'tests'] },
      { id: 'beyond', parts: ['refinement', 'meetings', 'agents', 'talks'] },
    ],
  },
  {
    id: 'allinsys',
    groups: [
      { id: 'built', parts: ['erp', 'components', 'email', 'configurator', 'documentation'] },
      { id: 'beyond', parts: ['github'] },
    ],
  },
]

export const projectOrder: readonly ProjectId[] = [
  'lab',
  'pepper',
  'fam-mcp',
  'plog',
  'demiurge',
  'roblox-with-swe',
]

/** Three of the agents in Demiurge's repository, as its folders name them. */
export const demiurgeAgents: readonly WrittenAgentId[] = [
  'architect',
  'executor',
  'executor-test-reviewer',
]

/** The tool of the university's server that answers each question. */
export const portalTools: Readonly<Record<PortalQuestionId, string>> = {
  week: 'get_agenda',
  absences: 'get_absences',
  degree: 'get_degree_progress',
}

export const portalQuestions: readonly PortalQuestionId[] = ['week', 'absences', 'degree']

export const docsSections: readonly { id: DocsSectionId; path: string }[] = [
  { id: 'overview', path: '' },
  { id: 'changelog', path: 'experience' },
  { id: 'technologies', path: 'stack' },
  { id: 'projects', path: 'projects' },
  { id: 'about', path: 'about' },
  { id: 'agents', path: 'agents' },
  { id: 'homelab', path: 'homelab' },
  { id: 'activity', path: 'activity' },
]

export const docsApps: readonly { id: DocsAppId; path: string }[] = [
  { id: 'resume', path: 'resume' },
  { id: 'contact', path: 'contact' },
  { id: 'blog', path: 'blog' },
  { id: 'repositories', path: 'projects/all' },
  { id: 'terminal', path: 'terminal' },
  { id: 'trash', path: 'trash' },
]

/** The repositories that exist because of the agents, or for them to use. */
export const agentTools: readonly string[] = [
  'fam-mcp',
  'demiurge',
  'my-skills',
  'roblox-assets-mcp',
  'hermes-better-chat',
  'lemon-pairing',
  'roblox-factory',
  'quarkus-mcp-server-poc',
]

/** What a project uses besides what its card lists. */
export const projectTechnologies: Readonly<Partial<Record<ProjectId, readonly string[]>>> = {
  lab: ['Prometheus'],
}

/** What the repositories outside the main projects are made with. */
export const otherProjectTechnologies: readonly string[] = [
  'Java 17/21',
  'TypeScript',
  'JavaScript',
  'Python',
  'Quarkus',
  'Node.js',
]

/** Projects that have a page of their own, besides the one about the repository. */
export const projectPages: Readonly<Partial<Record<ProjectId, string>>> = {
  lab: 'homelab',
  pepper: 'agents',
}

/** Shown after the main projects. */
export const moreProjects: readonly string[] = ['my-skills', 'hermes-better-chat', 'terminal-spire']

/** The pages at the bottom of a phone. The others are in the menu. */
export const dockSections: readonly DocsSectionId[] = ['overview', 'changelog', 'projects']
export const dockApps: readonly DocsAppId[] = ['resume', 'contact']
