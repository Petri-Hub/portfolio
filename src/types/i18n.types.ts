import type {
  AgentId,
  EducationId,
  HomelabGroupId,
  HomelabServiceName,
  JobId,
  ProfileLinkId,
  ProjectId,
  ProjectLinkKind,
  ReadmeTraitId,
  StackGroupId,
  TextSegment,
  TrashGroupId,
  TrashItemId,
} from './content.types'
import type { ActivityRangeId, ActivityTabId, AppId } from './desktop.types'
import type { TerminalCommandId } from './terminal.types'

type ErrorStrings = {
  title: string
  heading: string
  description: string
  back: string
}

type AppStrings = {
  label: string
  title: string
  blurb: string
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
  capabilities: readonly string[]
  moreLabel: string
}

type TrashItemStrings = {
  deleted: string
  size: string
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

export type Strings = {
  site: {
    name: string
    language: string
    ogImageAlt: string
  }
  errors: Record<404 | 500, ErrorStrings>
  desktop: {
    title: string
    description: string
    desktopLabel: string
    skipToContent: string
    systemMenuLabel: string
    closeWindow: string
    backToHome: string
    dismissToast: string
    emptyHintPrefix: string
    menus: {
      work: string
      projects: string
      lab: string
      writing: string
    }
    menuItems: {
      about: string
      changelog: string
      theme: string
      allProjects: string
      homelabStatus: string
      rssEnglish: string
      rssPortuguese: string
      notebook: string
    }
    status: {
      labLabel: string
      labAriaLabel: string
      searchAriaLabel: string
      searchShortcut: string
      themeAriaLabel: string
      day: string
      night: string
      clockLocation: string
      clockTooltip: string
      labTooltipHeading: string
      labTooltipBody: string
      searchTooltipHeading: string
      searchTooltipBody: string
      themeTooltipBody: string
    }
    mobile: {
      moreHeading: string
      homelabWidgetSubtitle: string
      latestChangeLabel: string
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
        notebook: string
      }
    }
    greetings: {
      morning: string
      afternoon: string
      evening: string
      late: string
    }
    welcomeToast: {
      title: string
      body: string
    }
  }
  apps: Record<AppId, AppStrings>
  readme: {
    title: string
    description: string
    role: string
    summary: string
    greetingSuffix: string
    tldr: readonly string[]
    ctaContact: string
    ctaResume: string
    whyHeading: string
    traits: Record<
      ReadmeTraitId,
      {
        title: string
        lines: readonly string[]
      }
    >
    traitLinks: {
      meetAgents: string
      metaHarness: string
      agenticSkills: string
      fintechWork: string
      meetGlobals: string
      jobByJob: string
    }
    technologiesHeading: string
    aboutHeading: string
    aboutParagraphs: readonly (readonly TextSegment[])[]
    facts: readonly string[]
    aboutLinks: {
      peekHomelab: string
      checkBlog: string
      codeOnGithub: string
    }
    onThisComputerHeading: string
    jumpYears: string
    jumpPostsSuffix: string
    jumpPostsSoon: string
    lastUpdatedPrefix: string
  }
  resume: {
    title: string
    description: string
    barNote: string
    printAction: string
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
    heading: string
    intro: string
    timeline: {
      work: string
      study: string
      now: string
    }
    educationLabel: string
    educationSummary: string
    stackLabel: string
    trailResume: string
    trailProjects: string
    jobs: Record<JobId, JobStrings>
    education: Record<EducationId, EducationStrings>
  }
  projects: {
    title: string
    description: string
    sidebarIntro: string
    favoritesHeading: string
    elsewhereHeading: string
    featuredLabel: string
    allRepositoriesLabel: string
    itemsCountSuffix: string
    backToProjects: string
    backToRepositories: string
    emptyHeading: string
    emptyIntro: string
    emptyTrashLink: string
    emptyTotalSuffix: string
    readmeLabel: string
    noReadme: string
    readmeFallback: string
    readOnGithub: string
    unavailable: string
    metadata: {
      started: string
      language: string
      lastPush: string
    }
    live: {
      labSuffix: string
      labAction: string
      blogSuffix: string
      blogAction: string
      pypiTemplate: string
    }
    linkLabels: Record<ProjectLinkKind, string>
    items: Record<ProjectId, ProjectStrings>
  }
  stack: {
    title: string
    description: string
    intro: string
    usedTemplate: string
    usedAtTemplate: string
    usedInTemplate: string
    usedAnd: string
    usedFallback: string
    groups: Record<StackGroupId, string>
  }
  contact: {
    title: string
    description: string
    toLabel: string
    subjectLabel: string
    defaultSubject: string
    messageLabel: string
    messagePlaceholder: string
    defaultBody: string
    sendAction: string
    copyAction: string
    elsewhereHeading: string
    note: string
    links: Record<ProfileLinkId, string>
    toasts: {
      openingMailTitle: string
      openingMailBodyPrefix: string
      copiedTitle: string
      copyFailedTitle: string
    }
  }
  activity: {
    title: string
    description: string
    tabsLabel: string
    rangeLabel: string
    tabs: Record<ActivityTabId, string>
    ranges: Record<ActivityRangeId, string>
    rangePhrases: {
      week: string
      month: string
      allPrefix: string
    }
    lab: {
      heading: string
      intro: string
      links: {
        howItsBuilt: string
        statusPage: string
        aiAgents: string
      }
      groups: Record<HomelabGroupId, string>
      downLabel: string
      checksLabelTemplate: string
      serviceDescriptions: Record<HomelabServiceName, string>
    }
    coding: {
      heading: string
      intro: string
      links: {
        whereTrackerRuns: string
        whatHoursBuilt: string
      }
      chartCaptionDay: string
      chartCaptionWeek: string
      last7Days: string
      last30Days: string
      beforeSuffix: string
      pastYearHeading: string
      activeDaysSuffix: string
      bestDayPrefix: string
      dayByDayHeading: string
      languagesHeading: string
      publicProjectsHeading: string
      noProjectsInRange: string
      todayPin: string
      unavailable: string
    }
    commits: {
      heading: string
      intro: string
      links: {
        everyChange: string
        everythingPublished: string
      }
      activeDays: string
      longestStreak: string
      daysSuffix: string
      busiestDayPrefix: string
      latestChangesHeading: string
      todayPin: string
      unavailable: string
    }
    agents: {
      heading: string
      intro: string
      whereTheyLive: string
      latestPublicWork: string
      lastActivePrefix: string
      idleLabel: string
      noPublicWork: string
      unavailable: string
      items: Record<AgentId, AgentStrings>
    }
    relativeTime: {
      today: string
      yesterday: string
      daysAgoTemplate: string
      lastWeek: string
      fewWeeksAgo: string
      lastMonth: string
      monthsAgoTemplate: string
      overYearAgo: string
    }
  }
  blog: {
    title: string
    description: string
    label: string
    heading: string
    text: string
    note: string
    readItIn: string
    topicsLabel: string
    rssFeedTitlePrefix: string
    openBlog: string
    rawNotes: string
    backToPosts: string
    readOnBlog: string
    noPostsHeading: string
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
  }
  trash: {
    title: string
    description: string
    barLead: string
    itemsCountSuffix: string
    emptyAction: string
    notEmptiedToast: string
    backToTrash: string
    getInfoHeading: string
    getInfoPrompt: string
    whatReplacedThem: string
    kindLabel: string
    deletedLabel: string
    sizeLabel: string
    whyHeading: string
    keptHeading: string
    groups: Record<TrashGroupId, string>
    singularGroups: Record<TrashGroupId, string>
    items: Record<TrashItemId, TrashItemStrings>
  }
  about: {
    title: string
    description: string
    version: string
    fields: {
      engineer: string
      role: string
      location: string
      uptime: string
      languages: string
      memory: string
      storage: string
      shell: string
      wallpaper: string
    }
    values: {
      role: string
      location: string
      uptimeTemplate: string
      languages: string
      memory: string
      storageLink: string
      storageSuffix: string
      shell: string
      wallpaper: string
    }
    experienceAction: string
    changelogAction: string
  }
}
