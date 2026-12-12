import type { AppId } from './desktop.types'

export type MarkId =
  | 'allinsys'
  | 'argo'
  | 'astro'
  | 'aws'
  | 'claude'
  | 'cloudflare'
  | 'docker'
  | 'expo'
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

export type Technology = {
  label: string
  mark?: MarkId
}

export type ProfileLinkId = 'github' | 'linkedin' | 'blog'

export type ProfileLink = {
  id: ProfileLinkId
  name: string
  href: string
  mark: MarkId
}

export type ReadmeTraitId = 'ai' | 'fintech' | 'ownership'

export type JobId = 'globals' | 'allinsys'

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
  showOnTimeline: boolean
}

export type StackGroupId = 'languages' | 'frameworks' | 'infrastructure' | 'data' | 'observability'

export type StackGroup = {
  id: StackGroupId
  items: readonly Technology[]
}

export type ProjectId = 'lab' | 'pepper' | 'plog' | 'demiurge' | 'fam-mcp' | 'roblox-with-swe'

export type ProjectLiveBadge = 'lab' | 'plog' | 'fam-mcp'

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

export type AgentRecord = {
  id: AgentId
  name: string
  tint: string
  botLogin: string
  wakapiUser: string
  repositoryUrl: string
}

export type TrashGroupId = 'designs' | 'projects' | 'tools'

export type TrashFileKind = 'folder' | 'zip' | 'pdf' | 'js' | 'php' | 'slides' | 'app' | 'core'

export type TrashItemId =
  | 'nextjs'
  | 'redesigns'
  | 'terrariaform'
  | 'search'
  | 'jarvis'
  | 'javacert'
  | 'glsl'
  | 'jquery'
  | 'grunt'
  | 'php'
  | 'vscode'
  | 'segfault'

export type TrashRecord = {
  id: TrashItemId
  name: string
  kind: TrashFileKind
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

export type HomelabService = {
  name: HomelabServiceName
  group: HomelabGroupId
}

export type TextSegment =
  | string
  | {
      label: string
      app: AppId
      select?: ProjectId | JobId
    }
