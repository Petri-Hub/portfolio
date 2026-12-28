export type MarkId =
  | 'allinsys'
  | 'argo'
  | 'astro'
  | 'aws'
  | 'claude'
  | 'cloudflare'
  | 'docker'
  | 'expo'
  | 'fam'
  | 'flyway'
  | 'github'
  | 'githubactions'
  | 'globals'
  | 'googlecloud'
  | 'grafana'
  | 'grunt'
  | 'javascript'
  | 'jquery'
  | 'keycloak'
  | 'kubernetes'
  | 'linkedin'
  | 'linux'
  | 'markdown'
  | 'modal'
  | 'modelcontextprotocol'
  | 'mongodb'
  | 'nestjs'
  | 'nextdotjs'
  | 'nodedotjs'
  | 'openjdk'
  | 'opensearch'
  | 'php'
  | 'postgresql'
  | 'preact'
  | 'prometheus'
  | 'pypi'
  | 'python'
  | 'quarkus'
  | 'react'
  | 'redis'
  | 'roblox'
  | 'rss'
  | 'sass'
  | 'tailscale'
  | 'terraform'
  | 'typescript'
  | 'vercel'

export type MarkShape =
  | {
      kind: 'path'
      path: string
      viewBox?: string
      fillRule?: 'evenodd'
    }
  | {
      kind: 'text'
      text: string
      boxed?: boolean
    }

type Technology = {
  label: string
  mark?: MarkId
}

export type ProfileLinkId = 'github' | 'linkedin' | 'blog'

export type ProfileLink = {
  id: ProfileLinkId
  name: string
  /** With `{language}` where the address has one version per language. */
  href: string
  mark: MarkId
}

export type JobId = 'globals' | 'allinsys'

export type JobPartGroupId = 'built' | 'running' | 'beyond'

export type JobPartId =
  | 'services'
  | 'providers'
  | 'anticipation'
  | 'whitelabel'
  | 'incidents'
  | 'infrastructure'
  | 'tests'
  | 'refinement'
  | 'meetings'
  | 'talks'
  | 'agents'
  | 'erp'
  | 'components'
  | 'email'
  | 'configurator'
  | 'documentation'
  | 'github'

export type JobRecord = {
  id: JobId
  organization: string
  mark: MarkId
  startYear: number
  endYear: number
  isCurrent: boolean
  stack: readonly Technology[]
}

export type EducationId = 'fam' | 'etec' | 'alura' | 'olympiads'

export type EducationRecord = {
  id: EducationId
  startYear: number
  endYear: number
}

export type StackGroupId = 'languages' | 'frameworks' | 'infrastructure' | 'data' | 'observability'

export type StackGroup = {
  id: StackGroupId
  items: readonly Technology[]
}

export type ProjectId = 'lab' | 'pepper' | 'plog' | 'demiurge' | 'fam-mcp' | 'roblox-with-swe'

/** What someone asks an assistant that is connected to the university's portal. */
export type PortalQuestionId = 'week' | 'absences' | 'degree'

type ProjectLiveBadge = 'lab' | 'plog' | 'fam-mcp'

export type ProjectLinkKind = 'repository' | 'status' | 'blog' | 'pypi' | 'play'

export type ProjectLink = {
  kind: ProjectLinkKind
  href: string
}

export type ProjectRecord = {
  id: ProjectId
  year: number
  live?: ProjectLiveBadge
  stack: readonly Technology[]
  links: readonly ProjectLink[]
}

export type AgentId = 'pepper' | 'lemon'

/** The projects whose card shows a drawing with what it works with around it. */
export type SceneId = AgentId | 'demiurge' | 'fam-mcp'

/** What the agents that Demiurge writes are for. */
export type WrittenAgentId = 'architect' | 'executor' | 'executor-test-reviewer'

export type SceneToolId =
  | 'mail'
  | 'calendar'
  | 'drive'
  | 'reminders'
  | 'research'
  | 'pulls'
  | 'discord'
  | 'roblox'
  | 'luau'
  | 'models'
  | 'tests'
  | 'grades'
  | 'absences'
  | 'exams'
  | 'tasks'
  | 'classes'
  | 'invoices'
  | 'agents'
  | 'prompts'
  | 'skills'
  | 'plans'
  | 'handoffs'
  | 'reviews'

export type AgentRecord = {
  id: AgentId
  name: string
  tint: string
  /** The color that can be read on the tint. */
  tintInk: string
  botLogin: string
  repositoryUrl: string
}

export type TrashGroupId = 'designs' | 'projects' | 'tools'

export type TrashItemId =
  | 'nextjs'
  | 'redesigns'
  | 'terrariaform'
  | 'search'
  | 'jarvis'
  | 'glsl'
  | 'jquery'
  | 'grunt'
  | 'php'
  | 'vscode'
  | 'segfault'

export type TrashRecord = {
  id: TrashItemId
  name: string
  group: TrashGroupId
}

export type HomelabServiceName =
  | 'AI Memory'
  | 'Hermes'
  | 'Home Assistant'
  | 'Wakapi'
  | 'BTOP'
  | 'cAdvisor'
  | 'Cloudflared'
  | 'NGINX'
  | 'Node Exporter'
  | 'Prometheus'
  | 'Rclone'
  | 'UpSnap'
  | 'Lemon Pairing'
  | 'Lemon Sandbox'

export type HomelabGroupId = 'applications' | 'infrastructure' | 'sandboxes'

/** What a service is there for. The groups above follow the folders of the lab repository. */
export type HomelabRoleId = 'agents' | 'tools' | 'network' | 'monitoring'

export type HomelabService = {
  name: HomelabServiceName
  group: HomelabGroupId
  role: HomelabRoleId
}

/** The pages of the docs, in the order of the menu. */
export type DocsSectionId =
  | 'overview'
  | 'changelog'
  | 'technologies'
  | 'projects'
  | 'about'
  | 'agents'
  | 'homelab'
  | 'activity'

/** The pages outside the menu, which open as small apps. */
export type DocsAppId = 'resume' | 'contact' | 'blog' | 'terminal' | 'repositories' | 'trash'

export type ReadmeTraitId = 'fintech' | 'ai' | 'ownership'
