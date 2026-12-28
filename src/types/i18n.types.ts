import type {
  AgentId,
  EducationId,
  HomelabRoleId,
  HomelabServiceName,
  JobId,
  JobPartGroupId,
  JobPartId,
  DocsAppId,
  DocsSectionId,
  ReadmeTraitId,
  PortalQuestionId,
  ProfileLinkId,
  ProjectId,
  SceneToolId,
  WrittenAgentId,
  ProjectLinkKind,
  StackGroupId,
  TrashGroupId,
  TrashItemId,
} from './content.types'
import type { ActivityRangeId } from './desktop.types'
import type { TerminalCommandId } from './terminal.types'

type ErrorStrings = {
  title: string
  heading: string
  description: string
  back: string
}

type JobStrings = {
  title: string
  when: string
  description: string
  points: readonly string[]
}

type EducationStrings = {
  what: string
  shortLabel: string
  where: string
  when: string
}

type ProjectStrings = {
  name: string
  summary: string
  text: string
}

type AgentStrings = {
  title: string
}

type TrashItemStrings = {
  deleted: string
  why: string
  kept: string
}

type ResumeSkillStrings = {
  label: string
  items: string
}

type ResumeJobStrings = {
  organization: string
  role: string
  location: string
  when: string
  scope: string
  points: readonly string[]
  stack?: string
}

type ResumeProjectStrings = {
  name: string
  stack: string
  description: string
}

type ResumeEducationStrings = {
  detail: string
  when: string
}

type HomeStrings = {
  live: {
    server: string
    coding: string
    github: string
    /** With `{count}`. */
    commits: string
  }
  activity: {
    title: string
    coding: string
    /** With `{time}`. */
    codingText: string
    codingChart: string
    languages: string
    github: string
    /** With `{count}`, `{days}`, `{date}` and `{most}`. */
    githubText: string
    changes: string
  }
  screens: {
    portal: Record<PortalQuestionId, string>
  }
  contactLabel: string
  search: string
  theme: string
  projectPage: string
  jobs: Record<JobId, readonly string[]>
  jobGroups: Record<JobPartGroupId, string>
  parts: Record<JobPartId, { title: string; text: string }>
  projects: Record<ProjectId, { text: string; more: readonly string[] }>
  about: {
    paragraphs: readonly string[]
    life: { title: string; text: string }
    education: string
  }
  contactNote: string
  docs: {
    rootLabel: string
    back: string
    toTop: string
    openMenu: string
    closeMenu: string
    tocLabel: string
    sectionLabels: Record<DocsSectionId, string>
    routes: Record<Exclude<DocsSectionId, 'overview'>, string>
    faces: Record<
      | 'years'
      | 'projects'
      | 'mainProjects'
      | 'period'
      | 'hours'
      | 'hello'
      | 'studies'
      | 'technologies'
      | 'leastUsed'
      | 'mostUsed'
      | 'server'
      | 'services'
      | 'agents'
      | 'agentCount',
      string
    >
    now: string
    clockLabel: string
    /** What the crow says, in the letters that `dotGlyphs` has. */
    welcome: string
    pagerLabel: string
    groupLabels: {
      sections: string
      elsewhere: string
    }
    newestFirst: string
    copyEmail: string
    emailCopied: string
    copyFailed: string
    checksSummary: string
    unavailable: string
    activeDaysLabel: string
    longestStreakLabel: string
    busiestDayLabel: string
    daysUnit: string
    contributionsUnit: string
    portalLabel: string
    latestPostLabel: string
    noPostsLabel: string
    noCommitsLabel: string
    dayModeLabel: string
    nightModeLabel: string
    moreDetails: string
    sceneTools: Record<SceneToolId, string>
    /** What each of the agents that Demiurge wrote does. */
    writtenAgents: Record<WrittenAgentId, string>
  }
}

type TitledText = { title: string; text: string }

/** The text of the pages that came after the first ones. */
type PageStrings = {
  languageSwitch: string
  apps: {
    title: string
    lead: string
    items: Record<DocsAppId | 'crow', TitledText>
    /** What the key of the terminal does, shown under it. */
    shortcut: string
  }
  homelab: {
    title: string
    lead: string
    description: string
    /** A name, and what the graph under the number shows. */
    facts: Record<'up' | 'uptime' | 'checks' | 'backups', { label: string; note: string }>
    checksEvery: string
    backupsEvery: string
    mapHeading: string
    /** The two ways in: who comes, and what brings them. */
    doors: Record<'internet' | 'devices', { from: string; text: string; through: string }>
    roles: Record<HomelabRoleId, string>
    machine: string
    machineSpec: string
    replyChart: string
    /** With `{value}`. */
    replyPeak: string
    uptimeUnit: string
    replyUnit: string
    howHeading: string
    how: readonly TitledText[]
    commitsLabel: string
  }
  agents: {
    title: string
    lead: string
    description: string
    items: Record<
      AgentId,
      { role: string; asked: readonly string[]; works: readonly string[]; more: string }
    >
    askedLabel: string
    worksLabel: string
    codingUnit: string
    chart: string
    /** With `{opened}` and `{merged}`. */
    pullRequests: string
    latest: string
    toolsHeading: string
    toolsText: string
    workHeading: string
    workText: string
    workSteps: readonly string[]
    workReview: string
    workLink: string
  }
  repositories: {
    title: string
    /** With `{count}`. */
    lead: string
    description: string
    filterLabel: string
    all: string
    nameColumn: string
    timeColumn: string
    moreHeading: string
    /** With `{count}`. */
    seeAll: string
    openSource: {
      heading: string
      lead: string
      project: string
      opened: string
      state: string
      date: string
      states: Record<'open' | 'merged' | 'closed', string>
    }
    shownFirst: string
  }
  project: {
    commitsChart: string
    languages: string
    started: string
    lastChange: string
    commits: string
    stars: string
    website: string
    liveHomelab: string
    liveAgents: string
    readme: string
    readMore: string
  }
  contact: {
    lead: string
    timeHeading: string
    mine: string
    yours: string
    same: string
    /** With `{hours}`. */
    ahead: string
    behind: string
  }
  blog: {
    lead: string
    read: string
    /** With `{count}`. */
    feeds: string
  }
  trash: { lead: string; stayed: string }
  experience: {
    services: string
    servicesNote: string
    servicesTitle: string
    fix: string
    fixBefore: string
    fixAfter: string
    assembly: string
    assemblyBefore: string
    assemblyAfter: string
  }
  stack: Record<'lead' | 'atWork' | 'inProjects' | 'otherProjects', string>
  activity: Record<'weeks' | 'most' | 'weekdays' | 'weekdaysText' | 'legend', string>
}

export type Strings = {
  home: HomeStrings
  pages: PageStrings
  site: {
    name: string
    ogImageAlt: string
  }
  errors: Record<404 | 500, ErrorStrings>
  desktop: {
    skipToContent: string
    dismissToast: string
    status: {
      searchShortcut: string
    }
    palette: {
      dialogLabel: string
      placeholder: string
      emptyState: string
      moveHint: string
      openHint: string
      shortcutHint: string
      groups: {
        windows: string
        projects: string
        experience: string
        stack: string
        trash: string
        actions: string
        links: string
      }
      actions: {
        copyEmail: string
        switchToDay: string
        switchToNight: string
        closeWindow: string
        openPrefix: string
      }
      keywords: {
        copyEmail: string
        switchToDay: string
        switchToNight: string
        closeWindow: string
      }
    }
    greetings: {
      morning: string
      afternoon: string
      evening: string
      late: string
    }
  }
  apps: {
    about: { label: string }
    contact: { label: string }
    resume: { label: string }
  }
  readme: {
    title: string
    description: string
    role: string
    tldr: readonly string[]
    greetingSuffix: string
    /** The names of the lines in the short list of facts. */
    sheet: Record<'work' | 'studies' | 'stack' | 'home' | 'languages', string>
    home: string
    languages: string
    /** What he works with the most, in a few words. */
    tech: readonly string[]
    whyHeading: string
    aroundHeading: string
    contactAction: string
    writeAction: string
    traits: Record<
      ReadmeTraitId,
      { title: string; text: string; steps: readonly string[]; link: string }
    >
  }
  resume: {
    title: string
    description: string
    printAction: string
    downloadAction: string
    role: string
    locationLine: string
    contactLine: string
    summary: string
    stackLabel: string
    languagesText: string
    headings: {
      summary: string
      skills: string
      experience: string
      projects: string
      education: string
      languages: string
    }
    skills: readonly ResumeSkillStrings[]
    jobs: readonly ResumeJobStrings[]
    projects: readonly ResumeProjectStrings[]
    education: readonly ResumeEducationStrings[]
  }
  experience: {
    title: string
    description: string
    timeline: {
      now: string
    }
    jobs: Record<JobId, JobStrings>
    education: Record<EducationId, EducationStrings>
  }
  projects: {
    title: string
    lead: string
    description: string
    allRepositoriesLabel: string
    noReadme: string
    readmeFallback: string
    readOnGithub: string
    linkLabels: Record<ProjectLinkKind, string>
    items: Record<ProjectId, ProjectStrings>
  }
  stack: {
    description: string
    groups: Record<StackGroupId, string>
  }
  contact: {
    title: string
    description: string
    toLabel: string
    subjectLabel: string
    defaultSubject: string
    messageLabel: string
    defaultBody: string
    sendAction: string
    copyAction: string
    links: Record<ProfileLinkId, string>
    toasts: {
      openingMailTitle: string
      copiedTitle: string
      copyFailedTitle: string
    }
  }
  activity: {
    description: string
    ranges: Record<ActivityRangeId, string>
    lab: {
      heading: string
      downLabel: string
      checksLabelTemplate: string
      serviceDescriptions: Record<HomelabServiceName, string>
    }
    coding: {
      unavailable: string
    }
    agents: {
      items: Record<AgentId, AgentStrings>
    }
  }
  blog: {
    title: string
    description: string
    noPostsText: string
  }
  terminal: {
    title: string
    description: string
    introLine: string
    helpHeading: string
    commands: Record<TerminalCommandId, string>
    commandLabel: string
    notFoundPrefix: string
    notFoundSuffix: string
    openingPrefix: string
    missingAppPrefix: string
    missingAppSuffix: string
    missingFilePrefix: string
    missingFileSuffix: string
    missingFilePrompt: string
    sudoResponse: string
    rmResponse: string
    hireResponse: string
    /** Under the list of commands. */
    secretHint: string
    snakeKeys: string
    snakeScore: string
    crowResponse: string
    themeDay: string
    themeNight: string
  }
  trash: {
    title: string
    description: string
    emptyAction: string
    notEmptiedToast: string
    groups: Record<TrashGroupId, string>
    items: Record<TrashItemId, TrashItemStrings>
  }
  about: {
    description: string
    fields: {
      engineer: string
      role: string
      location: string
      languages: string
      shell: string
    }
    values: {
      role: string
      location: string
      languages: string
      shell: string
    }
  }
}
