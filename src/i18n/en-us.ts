import type { Strings } from '@/types/i18n.types'

export const enUs: Strings = {
  site: {
    name: 'Fernando Petri',
    ogImageAlt:
      'The first page of petri.zip on the screen of a small device: Fernando Petri, full-stack software engineer with 4+ years in the role, the last two in fintech.',
  },
  home: {
    live: {
      server: 'Home server',
      coding: 'Coding, 30 days',
      github: 'GitHub, 1 year',
      commits: '{count} commits',
    },
    activity: {
      title: 'Activity',
      coding: 'Coding time',
      codingText:
        'I track my coding hours. My editors and terminals report to Wakapi, a tracker that runs on my home server, and in the last 30 days it counted {time}.',
      codingChart: 'Coding time per day in the last 30 days',
      languages: 'Languages, last 30 days',
      github: 'GitHub',
      githubText:
        '{count} contributions in the past year, on {days} different days. The busiest one was {date}, with {most}.',
      changes: 'Changes to this site',
    },
    screens: {
      portal: {
        week: 'What is due this week?',
        absences: 'Can I still miss class?',
        degree: 'When do I graduate?',
      },
    },
    contactLabel: 'How to reach me',
    search: 'Search',
    theme: 'Day or night',
    projectPage: 'project page',
    jobs: {
      globals: [
        'Globals is a fintech, and banking was all new to me when I joined. Other companies offer its products to their own customers, under their own brand: banking as a service, and receivables anticipation, which means getting paid early on what customers still owe.',
        "I've worked on pretty much every part of it: the backend, the web, the mobile apps, the infrastructure, and the conversations before and after the code.",
      ],
      allinsys: [
        'My first job as a developer. Allinsys is a Brazilian software consultancy, and its main system is an ERP, the kind of system a company uses to run its whole business. Other developers put its screens together by writing JSON, on top of the platform I worked on.',
        'What I built was used by those developers, and also by the clients on the other side of the screen. Most of it was legacy code, in JavaScript, jQuery, SCSS and PHP.',
      ],
    },
    jobGroups: { built: 'What I built', running: 'Keeping it running', beyond: 'Beyond the code' },
    parts: {
      services: {
        title: 'The banking platform',
        text: 'A legacy system of 37 microservices in Java and Quarkus. At first it was hard to even tell which service did what. With time I learned the whole thing, and for a while I was the only person looking after the services and the infrastructure. I also moved 28 of them into a single repository, so a change no longer means 28 places to version and release.',
      },
      providers: {
        title: 'Banking and credit providers',
        text: "I integrated four of them end to end, with REST APIs and webhooks: PIX and boleto (Brazilian payments), wire transfers, identity checks for new customers (KYC), prepaid cards and bank credit notes. The same payment can't happen twice and every operation has to be traceable, so a lot of this work was idempotency, reconciliation and audit trails.",
      },
      anticipation: {
        title: 'Receivables anticipation',
        text: "A platform I worked on from the first commit. It's an event-driven API in Java and Quarkus, with a back office, an operational CLI, and web and mobile apps for the users.",
      },
      whitelabel: {
        title: 'Mobile and web apps',
        text: 'There was a legacy React Native app and a Next.js internet banking app, each with one branch per client. I turned each one into a single codebase, and a fix for four clients went from about six hours to one deploy. I also built features in them, like the whole wire transfer flow, and published the updates on the App Store and Google Play.',
      },
      incidents: {
        title: 'Incidents and observability',
        text: "When something broke in production, I went to Grafana: logs in Loki, traces in Tempo and metrics from Prometheus. I had to find out if the cause was ours or a provider's, tell the people who needed to know, and fix what was on our side. I also followed the metrics of the infrastructure as a whole.",
      },
      infrastructure: {
        title: 'Infrastructure and releases',
        text: 'Kubernetes on AWS (EKS), with Argo CD and Terraform. I took care of image builds, deploys and rolling updates, and of services such as S3, ElastiCache and Secrets Manager. I also resized production service by service, because it was bigger than it needed to be, and nothing got slower.',
      },
      tests: {
        title: 'Automated tests',
        text: 'Unit and integration tests with JUnit and Mockito, API tests with RestAssured, interface tests with Cypress and Maestro, and load tests with K6.',
      },
      refinement: {
        title: 'Technical refinement',
        text: 'Before anyone started coding, I wrote down what had to be built: architecture decisions, use cases, contracts, business rules, acceptance criteria and test cases. Other developers worked from those plans.',
      },
      meetings: {
        title: 'Meetings and stakeholders',
        text: 'I joined meetings with the product team, the sales side, the providers and other stakeholders, to understand what they needed and to say what was possible.',
      },
      agents: {
        title: 'AI agents',
        text: 'I was one of the first people on the team to use MCP and sub-agents. Over time I built agents to plan, write, review and test code, to map the screens of an app, and to investigate incidents in Grafana. A person always approved the plan and reviewed what came out, and some of my colleagues used them too.',
      },
      talks: {
        title: 'Reviewing and teaching',
        text: 'I reviewed code every day, onboarded junior developers and helped a colleague move from monitoring into development. I also gave internal talks on idempotency, prompt engineering, AWS with Terraform and how MCP works, and one on automated tests for another company.',
      },
      erp: {
        title: 'The ERP platform',
        text: 'Everything had to be configurable, down to a single form field, because each client needed something different. I redid most of the layout, added themes and support for several windows at once, and made slow modules faster. I also rewrote the error handling, so a broken screen says if the problem is in the code or in the configuration.',
      },
      components: {
        title: 'Components',
        text: 'Tables, forms, text editors, maps with Google Maps and a file explorer for S3. Other developers configured each one for their client, without touching its code.',
      },
      email: {
        title: 'Email editor',
        text: 'A drag-and-drop editor for whole email templates, a bit like Canva. Email apps support very little CSS, so every style had to be inline. It also had a linter that gave the email a score before it was sent.',
      },
      configurator: {
        title: 'Product configurator',
        text: 'Another system, where you put a product together step by step and each choice changes the next ones. I took it over full of bugs and refactored all of it. Putting a product together went from about 20 seconds to 11 milliseconds. It also started to record every action, so I could replay a bug instead of guessing what the person had clicked.',
      },
      documentation: {
        title: 'Documentation',
        text: 'I built a docs engine. You describe a component in JSON, and it generates the wiki, the typing and the examples.',
      },
      github: {
        title: 'GitHub',
        text: 'The company had no version control. I set up its GitHub organization with the CEO and moved the code into it: teams, access, CI/CD on GitHub Actions and the branching model.',
      },
    },
    projects: {
      lab: {
        text: 'I took an old laptop and turned it into my home server. It runs my game servers, backups, everyday tools and AI agents.',
        more: [
          'It started because my friends and I wanted to play Satisfactory, a factory game. There were more than seven of us, and the server had to be on day and night. Now it also does the home automation, keeps a manga reader and tracks my coding time.',
          "I manage everything on it as code, in Terraform and Docker Compose, and GitHub Actions checks each change. I don't have access to my router, so Tailscale and Cloudflare tunnels handle the way in, and NGINX sends each address to the right service. The backups are done with Restic, which only stores what changed.",
        ],
      },
      pepper: {
        text: 'My AI assistant. I talk to her by chat, and she takes care of my reminders, mail and calendar, day and night.',
        more: [
          'She runs on my homelab, on an agent framework called Hermes, and opens pull requests from her own GitHub account.',
          'I also have a second agent, Lemon, that helps my friends code a Roblox game from Discord. Each agent has its own job and its own connections, and the repository shows how they are set up.',
        ],
      },
      plog: {
        text: "My blog, called PLOG. I write about what I'm studying while I learn it, in Portuguese and English.",
        more: [
          'The posts are about fundamentals, software architecture, distributed systems and experiments, with an opinion here and there.',
          'It is a static site. Astro turns the posts into pages, and only the search uses Preact. This site shares its setup.',
        ],
      },
      demiurge: {
        text: 'I made an AI agent that writes the instructions of other agents. It runs on Claude Code.',
        more: [
          'It is all plain Markdown: prompts, skills, plans and handoffs. One agent designs the others and the review steps they follow, including what happens when a step fails and when to stop.',
          'It is public, under the MIT license.',
        ],
      },
      'fam-mcp': {
        text: 'My university portal has no API, so I built a server that lets AI assistants read my grades, absences and exams.',
        more: [
          'It is an MCP server, which is how AI assistants connect to other systems. It signs in to the portal as me and returns the data in a structured format. It has 21 tools, all of them read-only.',
          'It is published on PyPI.',
        ],
      },
      'roblox-with-swe': {
        text: "A Roblox game I'm making with my friends. I take care of it like a software project, with version control, tests and releases.",
        more: [
          'The places are in source control, with linting, automated tests, Git Flow, and releases to staging and production, all on Linux.',
          "My friends don't need to write code. They ask for a change on Discord, and Lemon, one of my agents, writes it and opens a pull request.",
        ],
      },
    },
    about: {
      paragraphs: [
        "I've liked making things since I was a kid. Around 12 to 14 I was editing videos, running a YouTube channel and making games inside other games. I learned English around then too, playing online with people from abroad.",
        'I found programming in high school, in a technical course, and I liked it. It was another way of making things, and I could do a lot more with it.',
        'My first job was building the pieces other developers used to put together whole systems. Then I moved to payments, where banking was all new to me and I learned it by building it.',
        'What I like most about software is that you can make almost anything with it, from the equipment used in a surgery to the game you play with your friends to relax.',
        "I'll probably code until I die. Even rich, I'd still be making games, testing something dumb or helping my family.",
      ],
      life: {
        title: 'Outside work',
        text: 'I like volleyball, indie games and ARG puzzles, which are mysteries people solve together online. One day I want to release a game of my own.',
      },
      education: 'Education',
    },
    contactNote: 'I usually answer within a day, in Portuguese or English.',
    docs: {
      rootLabel: 'docs',
      back: 'Back',
      toTop: 'Top',
      openMenu: 'Menu',
      closeMenu: 'Close',
      tocLabel: 'Page navigation',
      sectionLabels: {
        overview: 'Introduction',
        changelog: 'Experience',
        projects: 'Projects',
        homelab: 'Homelab',
        agents: 'AI agents',
        activity: 'Activity',
        about: 'About',
        technologies: 'Stack',
      },
      routes: {
        changelog: "The places I've worked, and what I did in each one.",
        projects: 'Things I built because I wanted to, or because I needed them.',
        homelab: 'An old laptop of mine that became a server.',
        agents: 'Meet Pepper and Lemon, and the tools I made for agents.',
        activity: "How much I've been coding lately.",
        about: 'How I started, what I like, and my studies.',
        technologies: 'What I use to build things, and where I used each one.',
      },
      faces: {
        server: 'services up',
        services: 'services at home',
        agents: 'hours coding, between the two',
        agentCount: 'AI agents',
        years: 'years as a developer',
        projects: 'projects on GitHub',
        mainProjects: 'the main ones',
        period: 'last 30 days',
        hours: 'coding',
        hello: 'HI',
        studies: 'my studies, year by year',
        technologies: 'technologies',
        leastUsed: 'least used',
        mostUsed: 'used the most',
      },
      now: 'Now',
      clockLabel: 'São Paulo',
      welcome: 'WELCOME',
      pagerLabel: 'Previous and next page',
      groupLabels: {
        sections: 'Sections',
        elsewhere: 'Other pages',
      },
      newestFirst: 'Newest first',
      copyEmail: 'Copy',
      emailCopied: 'Email copied',
      copyFailed: "Couldn't copy email",
      checksSummary: '{up}/{total} up',
      unavailable: 'Source unavailable right now.',
      activeDaysLabel: 'Active days',
      longestStreakLabel: 'Longest streak',
      busiestDayLabel: 'Busiest day',
      daysUnit: 'days',
      contributionsUnit: 'contributions',
      portalLabel: 'My university portal',
      latestPostLabel: 'Latest post',
      noPostsLabel: 'No posts available right now.',
      noCommitsLabel: 'No public commits yet.',
      dayModeLabel: 'Toggle day and night: day',
      nightModeLabel: 'Toggle day and night: night',
      moreDetails: 'More details',
      sceneTools: {
        mail: 'Gmail',
        calendar: 'Calendar',
        drive: 'Drive',
        reminders: 'Reminders',
        research: 'Research',
        pulls: 'PRs',
        discord: 'Discord',
        roblox: 'Roblox',
        luau: 'Luau',
        models: 'Models',
        tests: 'Tests',
        grades: 'Grades',
        absences: 'Absences',
        exams: 'Exams',
        tasks: 'Tasks',
        classes: 'Classes',
        invoices: 'Invoices',
        agents: 'Agents',
        prompts: 'Prompts',
        skills: 'Skills',
        plans: 'Plans',
        handoffs: 'Handoffs',
        reviews: 'Reviews',
      },
      writtenAgents: {
        architect: 'Plans the work',
        executor: 'Writes the code',
        'executor-test-reviewer': 'Reviews the tests',
      },
    },
  },
  pages: {
    languageSwitch: 'Language',
    apps: {
      title: 'Apps',
      lead: 'Some smaller pages, and a couple of toys I made.',
      items: {
        resume: { title: 'Resume', text: 'One page, ready to print.' },
        contact: { title: 'Contact', text: 'Write me a message.' },
        blog: { title: 'Blog', text: 'What I write while I study.' },
        repositories: { title: 'All projects', text: 'Everything on my GitHub.' },
        terminal: { title: 'Terminal', text: 'The same site, by typing.' },
        trash: { title: 'Trash', text: 'What I gave up on, and why.' },
        crow: { title: 'Crow', text: 'Watch it land again.' },
      },
      shortcut: 'opens it from any page',
    },
    homelab: {
      title: 'Homelab',
      lead: 'This is an old laptop of mine that became a server. I use it for my tools, my AI agents, my backups and a few game servers for my friends.',
      description:
        'The home server of Fernando Petri: what runs on it, how it is reached, live status.',
      facts: {
        up: { label: 'Services up', note: 'one for each service' },
        uptime: { label: 'Uptime, 30 days', note: 'each service, 99 to 100%' },
        checks: { label: 'Checked', note: 'the last 50 checks' },
        backups: { label: 'Backed up', note: '72 a day, today so far' },
      },
      checksEvery: 'every minute',
      backupsEvery: 'every 20 min',
      mapHeading: 'How it fits together',
      doors: {
        internet: {
          from: 'From the internet',
          text: 'Anything private asks for a code sent by email.',
          through: 'Cloudflare tunnel',
        },
        devices: {
          from: 'From my devices',
          text: 'For me and some friends, on a private network.',
          through: 'Tailscale',
        },
      },
      roles: {
        agents: 'AI agents',
        tools: 'Everyday tools',
        network: 'Network and backups',
        monitoring: 'Monitoring',
      },
      machine: 'The laptop',
      machineSpec: '8 cores, 16 GB, Ubuntu',
      replyChart: 'Reply time, last 24 hours',
      replyPeak: 'highest: {value} ms',
      uptimeUnit: 'up in 30 days',
      replyUnit: 'to reply, on average',
      howHeading: 'How I run it',
      how: [
        {
          title: 'As code',
          text: 'I describe the network in Terraform and the services in Docker Compose, and GitHub Actions checks each change I make.',
        },
        {
          title: 'No open ports',
          text: "I don't have access to my router, so everything comes in through a tunnel or a private network.",
        },
        {
          title: 'On little memory',
          text: 'The laptop only has 16 GB, so I gave each container a limit. Most of them use less than 64 MB.',
        },
      ],
      commitsLabel: 'Commits since the first day',
    },
    agents: {
      title: 'AI agents',
      lead: 'I have two AI agents living on my home server, and they answer me at any time. Each one has its own job, its own tools and its own GitHub account.',
      description:
        'Pepper and Lemon, the AI agents of Fernando Petri, and the tools he made for agents.',
      items: {
        pepper: {
          role: 'My assistant',
          asked: ['Telegram', 'Discord'],
          works: ['Mail', 'Calendar', 'Reminders', 'Research', 'Pull requests'],
          more: 'how she is set up',
        },
        lemon: {
          role: 'Builds a Roblox game with my friends',
          asked: ['Discord'],
          works: ['Roblox Studio', 'Game code', '3D models', 'Pull requests'],
          more: 'the game he works on',
        },
      },
      askedLabel: 'Reached on',
      worksLabel: 'Works with',
      codingUnit: 'coding',
      chart: 'Hours coding, per week',
      pullRequests: '{opened} public pull requests, {merged} merged',
      latest: 'Latest public work',
      toolsHeading: 'Tools I made for agents',
      toolsText: "MCP servers, plugins and skills I've been making. They're all public.",
      workHeading: 'At work',
      workText:
        'I built agent workflows for these four steps, and my colleagues used them too. A person always reviewed what came out.',
      workSteps: ['Refinement', 'Implementation', 'Code review', 'Incidents'],
      workReview: 'a person reviews',
      workLink: 'the job',
    },
    repositories: {
      title: 'All projects',
      lead: 'This is everything I have public on GitHub, {count} repositories. The descriptions come from there.',
      description: 'Every public repository of Fernando Petri, with its language and history.',
      filterLabel: 'Filter by language',
      all: 'All',
      nameColumn: 'Project',
      timeColumn: 'From the first day to the last change',
      shownFirst: 'One of the six I show first',
      moreHeading: 'More from my GitHub',
      seeAll: 'See all {count} projects',
      openSource: {
        heading: 'Open source',
        lead: 'Sometimes I contribute to open source projects. These are some of them:',
        project: 'Project',
        opened: 'What I opened',
        state: 'State',
        date: 'Date',
        states: { open: 'open', merged: 'merged', closed: 'closed' },
      },
    },
    project: {
      commitsChart: 'Commits, from the first day to the last change',
      languages: 'Languages',
      started: 'Started',
      lastChange: 'Last change',
      commits: 'Commits',
      stars: 'Stars',
      website: 'website',
      liveHomelab: 'see it running',
      liveAgents: 'meet the agents',
      readme: 'README, from GitHub',
      readMore: 'Read the rest',
    },
    contact: {
      lead: 'You can write to me about work, a project or something you saw here. I usually answer within a day, in Portuguese or English.',
      timeHeading: 'My time and yours',
      mine: 'Me',
      yours: 'You',
      same: 'We are in the same time zone.',
      ahead: 'You are {hours} h ahead of me.',
      behind: 'You are {hours} h behind me.',
    },
    blog: {
      lead: "I write about what I'm studying while I learn it. Every post is in Portuguese and English.",
      read: 'read it on the blog',
      feeds: 'RSS',
    },
    trash: {
      lead: 'Things I gave up on, why, and what I kept from each one.',
      stayed: 'What stayed',
    },
    experience: {
      servicesTitle: '37 microservices',
      services:
        '28 went into a single repository. For a while I was the only one looking after all 37.',
      servicesNote: '28 of 37 microservices moved into a single repository',
      fix: 'A fix for four clients',
      fixBefore: 'about 6 hours, one branch each',
      fixAfter: 'one deploy',
      assembly: 'Assembling a product',
      assemblyBefore: 'before, about 20 seconds',
      assemblyAfter: 'after, 11 milliseconds',
    },
    stack: {
      lead: "These are the languages and tools I work with. Pick one and I'll show you where I used it.",
      atWork: 'At work',
      inProjects: 'In my projects',
      otherProjects: 'Smaller projects',
    },
    activity: {
      weeks: 'Hours per week',
      most: 'most: {value}',
      weekdays: 'By day of the week, on average',
      weekdaysText: 'Average per day, since I started counting.',
      legend: 'Each square is a day. The bigger it is, the more I did.',
    },
  },
  errors: {
    404: {
      title: 'Page not found',
      heading: 'This page does not exist',
      description: 'The address may be wrong, or the page moved during the rebuild.',
      back: 'Go back home',
    },
    500: {
      title: 'Server error',
      heading: 'Something went wrong',
      description: 'The page failed to load. Try again in a moment, or return to the desktop.',
      back: 'Go back home',
    },
  },
  desktop: {
    skipToContent: 'Skip to content',
    dismissToast: 'Dismiss',
    status: {
      searchShortcut: 'Ctrl K',
    },
    palette: {
      dialogLabel: 'Command palette',
      placeholder: 'Search a page, a project or a technology',
      emptyState: 'Nothing matches. Try "lab", "java" or "trash".',
      moveHint: 'move',
      openHint: 'open',
      shortcutHint: 'Ctrl K or / anywhere',
      groups: {
        windows: 'Pages',
        projects: 'Projects',
        experience: 'Experience',
        stack: 'Stack',
        trash: 'Trash',
        actions: 'Actions',
        links: 'Links',
      },
      actions: {
        copyEmail: 'Copy email address',
        switchToDay: 'Switch to day',
        switchToNight: 'Switch to night',
        closeWindow: 'Close window',
        openPrefix: 'Open',
      },
      keywords: {
        copyEmail: 'mail contact',
        switchToDay: 'theme light mode',
        switchToNight: 'theme dark mode',
        closeWindow: 'back desktop',
      },
    },
    greetings: {
      morning: 'Good morning,',
      afternoon: 'Good afternoon,',
      evening: 'Good evening,',
      late: 'Up late?',
    },
  },
  apps: {
    about: {
      label: 'About',
    },
    contact: {
      label: 'Contact',
    },
    resume: {
      label: 'Resume',
    },
  },
  readme: {
    title: 'Software engineer',
    description:
      'SWE with 4+ years in the role, the last two in fintech. Fullstack, infrastructure, AI agents and homelab.',
    role: 'Full-stack software engineer with 4+ years in the role, the last two in fintech.',
    tldr: [
      'I work heavily with AI in high-ownership environments, delivering code end to end.',
      "Off work I tinker with my homelab, write on my blog and study whatever I'm curious about.",
    ],
    greetingSuffix: "I'm",
    sheet: {
      work: 'Work',
      studies: 'Studies',
      stack: 'Stack',
      home: 'Based in',
      languages: 'Languages',
    },
    home: 'Brazil, UTC-3',
    languages: 'Portuguese and English (C1)',
    tech: ['Java and Quarkus', 'TypeScript and React', 'AWS and Kubernetes'],
    whyHeading: 'Why you might like me',
    aroundHeading: 'Take a look around',
    contactAction: 'Contact me',
    writeAction: 'Send me a message',
    traits: {
      fintech: {
        title: 'Fintech',
        text: 'Two years in banking and credit, where mistakes are expensive and regulation and security are strict.',
        steps: ['PIX', 'Boleto', 'Wire transfers', 'Prepaid cards', 'Bank credit notes'],
        link: 'the fintech work',
      },
      ai: {
        title: 'AI builder',
        text: 'Using AI since 2022, from Copilot autocomplete to 24/7 agents and a software factory at work.',
        steps: ['Copilot, 2022', 'Cursor', 'OpenCode', 'Claude Code', 'My own agents'],
        link: 'meet the agents',
      },
      ownership: {
        title: 'Ownership',
        text: 'I take work from the idea to production and keep it running, sometimes on my own.',
        steps: ['The idea', 'Backend', 'Screens', 'Infrastructure', 'Whatever breaks after'],
        link: 'job by job',
      },
    },
  },
  resume: {
    title: 'Resume',
    description: 'One-page printable resume of Fernando Petri, software engineer.',
    printAction: 'Print',
    downloadAction: 'Download PDF',
    role: 'Software Engineer | Backend and Full-Stack',
    locationLine: 'Nova Odessa, SP, Brazil (Campinas region) | On-site, hybrid or remote',
    contactLine:
      'fernando.petri01@gmail.com | linkedin.com/in/fernando-petri | github.com/Petri-Hub | petri.zip',
    summary:
      'Software engineer with four years in production, the last two in banking and payment systems. Builds back ends in Java and Quarkus and front ends in TypeScript with Next.js and React Native, shipped to Kubernetes on AWS. Works with AI agents daily, with human review on what they produce.',
    stackLabel: 'Stack',
    languagesText: 'Portuguese (native), English (C1)',
    headings: {
      summary: 'Summary',
      skills: 'Technical Skills',
      experience: 'Professional Experience',
      projects: 'Selected Projects',
      education: 'Education',
      languages: 'Languages',
    },
    skills: [
      { label: 'Languages', items: 'Java, TypeScript, JavaScript, Python, SQL' },
      {
        label: 'Back end',
        items: 'Quarkus, Node.js, NestJS, REST APIs, webhooks, event-driven, microservices',
      },
      { label: 'Front end', items: 'React, Next.js, React Native' },
      { label: 'Data', items: 'PostgreSQL, MongoDB, Redis, OpenSearch' },
      {
        label: 'Cloud and DevOps',
        items: 'AWS, Kubernetes, Docker, Argo CD, Terraform, GitHub Actions, CI/CD',
      },
      {
        label: 'Security and observability',
        items: 'Keycloak, OAuth2, OIDC, Grafana, Prometheus, Loki, Tempo',
      },
      {
        label: 'AI engineering',
        items: 'Claude Code, MCP, AI agent workflows, human-in-the-loop',
      },
    ],
    jobs: [
      {
        organization: 'Globals',
        role: 'Software Engineer',
        location: 'Americana, SP',
        when: 'Nov 2024 - Present',
        scope:
          'Fintech with two whitelabel, multi-tenant payment products, banking as a service and receivables anticipation. Took features from the request to production, through architecture, implementation, QA and release.',
        points: [
          'Integrated four banking and credit providers end to end over REST APIs and webhooks: PIX, boleto, TED, KYC onboarding, prepaid cards and bank credit notes (CCB), with idempotency, reconciliation and audit trails.',
          'Built the receivables anticipation platform from the first commit: an event-driven Java and Quarkus API with AOT compilation, a back office, an operational CLI, and Keycloak (OAuth2, OIDC) as code in Terraform.',
          'Turned a React Native app and a Next.js internet banking app from a branch per client into one whitelabel codebase. A fix for four clients went from about six hours to a single deploy.',
          'Kept 37 Java and Quarkus microservices running on Kubernetes (EKS) with Argo CD and Terraform, part of that time as the only engineer on them, and consolidated 28 of them into a monorepo.',
          'Built AI agent workflows for technical refinement, implementation, code review and incident investigation over logs and traces, with human-in-the-loop review, also used by colleagues.',
          'Gave internal talks on idempotency, MCP internals and prompt engineering, and onboarded junior developers.',
        ],
        stack:
          'Java, Quarkus, TypeScript, Next.js, React Native, Expo, Node.js, NestJS, PostgreSQL, MongoDB, Redis, OpenSearch, Keycloak, Flyway, Docker, Kubernetes, Argo CD, Terraform, AWS, Grafana, Prometheus, Loki, Tempo',
      },
      {
        organization: 'Allinsys',
        role: 'Software Engineer',
        location: 'Remote',
        when: 'Jul 2022 - Oct 2024',
        scope:
          'Software consultancy with a JavaScript low-code platform on which other developers assembled whole ERPs in JSON.',
        points: [
          'Built the component layer those developers consumed: tables, forms, maps, text editors and a file explorer, each one configurable per client down to a single form input.',
          "Set up the company's GitHub organization with the CEO, in a company with no version control: teams, access management, CI/CD on GitHub Actions and the branching model.",
          'Refactored a product configurator with cascading compatibility rules. Removing a factorial iteration took assembly from 20 seconds to 11 milliseconds.',
        ],
      },
    ],
    projects: [
      {
        name: 'fam-mcp',
        stack: 'Python, FastMCP',
        description:
          'MCP server with 21 read-only tools that turns a university portal with no API into structured data for AI assistants. Published on PyPI.',
      },
      {
        name: 'lab',
        stack: 'Terraform, Docker Compose',
        description:
          'Homelab on one laptop, declared as code: Cloudflare tunnel with one-time-code access, NGINX reverse proxy, deduplicated Restic backups and Terraform validation in GitHub Actions.',
      },
      {
        name: 'demiurge',
        stack: 'Claude Code, Markdown',
        description:
          'Public harness where an agent designs other agents and the review pipelines they follow: phases, failure paths and exit conditions. MIT licensed.',
      },
    ],
    education: [
      {
        detail: 'Bachelor of Computer Science, Faculdade de Americana (FAM)',
        when: 'Expected Jun 2028',
      },
      {
        detail: 'Technical Diploma in Systems Development, ETEC Polivalente de Americana',
        when: '2019 - 2021',
      },
      {
        detail: 'Silver Medal, Brazilian Physics Olympiad for Public Schools (OBFEP)',
        when: '2018',
      },
    ],
  },
  experience: {
    title: 'Experience',
    description: 'Four years in production across fintech payments and a low-code platform.',
    timeline: {
      now: 'now',
    },
    jobs: {
      globals: {
        title: 'Software Engineer',
        when: 'Nov 2024 to now',
        description:
          'A fintech. Multi-tenant, whitelabel products that other companies offer to their own customers: banking as a service + receivables anticipation.',
        points: [
          'Kept +30 microservices (Java / Quarkus) running, part of that time as the only person on them and on the infra.',
          'Plugged in 4 banking / credit providers end to end: webhooks, PIX and boleto (Brazilian payments), wire transfers, KYC onboarding, prepaid card issuing.',
          'Built the receivables anticipation platform (getting paid early on what customers still owe) from the first commit: bank credit note issuing, modules, features, tests.',
          'Turned a React Native app + a Next.js internet banking app from a branch per client into a real whitelabel. A fix for 4 clients: ~6 hours -> 1 deploy.',
          'Pulled 28 microservices into a monorepo and redid the Argo CD config. A change stopped meaning 28 repos to version, release and keep in sync.',
        ],
      },
      allinsys: {
        title: 'Software Engineer, remote',
        when: 'Jul 2022 to Oct 2024',
        description:
          'Brazilian software consultancy, remote. A low-code platform: other devs assembled whole ERPs (business systems) in JSON, on top of what I built.',
        points: [
          'Refactored a product configurator with cascading compatibility rules: ~20 seconds -> ~11 ms to assemble a product.',
          "Set up the company's GitHub organization with the CEO and moved the code into it: teams, access management, CI/CD on GitHub Actions, branching model.",
          'Built a docs engine: document a component in JSON, get the wiki, the typing and the examples.',
          'Built the component layer those devs used + new error handling: a broken screen says if the code or the config is at fault.',
        ],
      },
    },
    education: {
      fam: {
        what: 'Computer Science',
        shortLabel: 'Computer Science',
        where: 'Faculdade de Americana (FAM)',
        when: '2024 to 2028',
      },
      etec: {
        what: 'Systems development, technical course',
        shortLabel: 'ETEC',
        where: 'ETEC Polivalente de Americana, with high school',
        when: '2019 to 2021',
      },
      alura: {
        what: 'Alura',
        shortLabel: 'Alura',
        where: 'Continuing education: 3 learning paths, 54 courses',
        when: 'since 2021',
      },
      olympiads: {
        what: 'Olympiads',
        shortLabel: 'Olympiads',
        where:
          'Silver, Brazilian Physics Olympiad for Public Schools (OBFEP), 2018. Bronze, OBMEP, 2015.',
        when: '2015 to 2018',
      },
    },
  },
  projects: {
    title: 'Projects',
    lead: 'These are the projects I like the most, my most recent ones and the ones I put the most care into. There are more at the end of the page.',
    description:
      'Side projects built outside work: homelab, AI agents, blog and open-source tools.',
    allRepositoriesLabel: 'All projects',
    noReadme: 'No README in this one yet.',
    readmeFallback: "Couldn't load the README.",
    readOnGithub: 'read it on GitHub',
    linkLabels: {
      repository: 'repository',
      status: 'status page',
      blog: 'blog',
      pypi: 'pypi',
      play: 'play it',
    },
    items: {
      lab: {
        name: 'Homelab',
        summary: 'My server at home: an old laptop, managed entirely as code.',
        text: 'Started as a 24/7 Satisfactory (factory game) server for 7+ of us. Now it runs game servers, backups, everyday tools and my AI agents, in Terraform + Docker Compose. No access to my router, so Tailscale + Cloudflare tunnels handle the way in.',
      },
      pepper: {
        name: 'Pepper',
        summary: 'The home of my 24/7 Hermes agents, in my homelab.',
        text: "Each agent has its own job and what it's wired to. Pepper is the main one: reminders, mail and calendar, and she opens pull requests.",
      },
      plog: {
        name: 'Blog',
        summary: 'My blog, in Portuguese + English.',
        text: "What I'm studying / trying, written as I learn: fundamentals, architecture, distributed systems, experiments, some opinions. Astro turns the posts into static pages.",
      },
      demiurge: {
        name: 'Demiurge',
        summary: 'My meta-harness: an agent that writes the instructions of other agents.',
        text: 'A Claude Code harness in plain Markdown: prompts, skills, plans and handoffs. Public, MIT licensed.',
      },
      'fam-mcp': {
        name: 'University MCP',
        summary: 'My university portal has no API, so I built an MCP for it.',
        text: 'An MCP server: it signs in as me and hands AI assistants my grades / absences / exams as structured data. Published on PyPI.',
      },
      'roblox-with-swe': {
        name: 'Roblox with SWE',
        summary: 'A Roblox game built like a software project.',
        text: 'Places in source control, linting, automated tests, Git Flow and staging / production releases, all on Linux. Next step: friends building it through branches and reviewed pull requests, with an agent helping from Discord.',
      },
    },
  },
  stack: {
    description: 'Languages, frameworks, infrastructure, databases and observability tools I use.',
    groups: {
      languages: 'Languages',
      frameworks: 'Frameworks',
      infrastructure: 'Cloud and infrastructure',
      data: 'Data',
      observability: 'Observability',
    },
  },
  contact: {
    title: 'Contact',
    description: 'Reach Fernando Petri by email, GitHub, LinkedIn or PLOG.',
    toLabel: 'To',
    subjectLabel: 'Subject',
    defaultSubject: 'Hello from petri.zip',
    messageLabel: 'Message',
    defaultBody: 'Hi Fernando,\n\n',
    sendAction: 'Open in your mail app',
    copyAction: 'Copy address',
    links: {
      github: 'Where most of the stuff I try ends up.',
      linkedin: 'The formal version of me, and where I post about my homelab.',
      blog: "What I'm studying and trying, written while I learn it.",
    },
    toasts: {
      openingMailTitle: 'Opening your mail app',
      copiedTitle: 'Address copied',
      copyFailedTitle: "Couldn't copy",
    },
  },
  activity: {
    description:
      'What I have been doing: hours of code, languages, and commits and pull requests on GitHub.',
    ranges: {
      week: 'Week',
      month: '30 days',
      all: 'All time',
    },
    lab: {
      heading: 'My home server: {up} of {total} services up.',
      downLabel: 'down',
      checksLabelTemplate: '{uptime}% of the last {count} checks passed',
      serviceDescriptions: {
        'AI Memory': 'A long-term memory my AI agents share across machines',
        Hermes: 'The agent framework that runs Pepper and Lemon',
        'Home Assistant': 'Home automation, and the voice assistant at home',
        Wakapi: "Tracks coding time, mine and my agents'",
        BTOP: 'A live system monitor, in the browser',
        cAdvisor: 'Measures what each container uses',
        Cloudflared: 'A tunnel that brings public traffic in safely',
        NGINX: 'Sends each domain to the right service',
        'Node Exporter': "Reports the laptop's CPU, memory and disk",
        Prometheus: 'Keeps 180 days of those numbers',
        Rclone: 'Sends the backups to Cloudflare R2',
        UpSnap: 'Wakes my main PC over the network',
        'Lemon Pairing': "Connects Lemon to Roblox Studio on a friend's machine",
        'Lemon Sandbox': "Lemon's workspace for the Roblox game",
      },
    },
    coding: {
      unavailable:
        "The coding numbers couldn't be loaded right now. They come back on the next refresh, which happens three times a day.",
    },
    agents: {
      items: {
        pepper: {
          title: 'My personal assistant, by chat',
        },
        lemon: {
          title: 'Codes a Roblox game with my friends, from Discord',
        },
      },
    },
  },
  blog: {
    title: 'Blog',
    description: 'PLOG: technical posts and experiments in Portuguese and English.',
    noPostsText:
      'The blog is new. New posts show up here a few hours after they are published on PLOG.',
  },
  terminal: {
    title: 'Terminal',
    description: 'A small interactive shell for petri.zip.',
    introLine:
      'The same site, by typing. Try whoami, projects or lab, or type help for everything.',
    helpHeading: 'Commands',
    commands: {
      help: 'list the commands',
      whoami: 'who made this',
      ls: 'list the pages and files',
      cat: 'read a file, like cat about.txt',
      open: 'open a page, like open projects',
      projects: 'the projects I show first',
      repos: 'everything on my GitHub',
      stack: 'the tools I work with',
      wakapi: 'my coding time, from the tracker',
      lab: 'how my home server is doing',
      agents: 'Pepper and Lemon, my AI agents',
      neofetch: 'me, at a glance',
      contact: 'how to reach me',
      theme: 'day or night',
      date: 'the date and time',
      sudo: 'try it',
      rm: 'try it, carefully',
      hire: 'write me a message',
      clear: 'clear the screen',
      exit: 'back to the first page',
    },
    commandLabel: 'Command',
    notFoundPrefix: 'fish: Unknown command:',
    notFoundSuffix: 'Try help.',
    openingPrefix: 'Opening',
    missingAppPrefix: 'open: no page called',
    missingAppSuffix: 'Try:',
    missingFilePrefix: 'cat:',
    missingFileSuffix: 'No such file or directory',
    missingFilePrompt: 'cat: which file? Try about.txt',
    sudoResponse: 'petri is not in the sudoers file. This incident will be reported to Pepper.',
    rmResponse: "Moved to Trash. It's getting full in there.",
    hireResponse: 'Opening a message...',
    secretHint: 'And two more that are not on this list.',
    snakeKeys: 'Arrows or WASD to turn, swipe on a phone, q to leave.',
    snakeScore: 'Squares eaten:',
    crowResponse: 'Look up.',
    themeDay: 'Switched to day.',
    themeNight: 'Switched to night.',
  },
  trash: {
    title: 'Trash',
    description: 'Projects, designs and tools left behind, and what stayed from each.',
    emptyAction: 'Empty Trash',
    notEmptiedToast: 'Not emptied',
    groups: {
      designs: 'Designs',
      projects: 'Projects',
      tools: 'Tools',
    },
    items: {
      nextjs: {
        deleted: 'Dec 2026',
        why: 'The site before this one, in Next.js.',
        kept: 'The domain. The site moved to Astro, in Portuguese and English.',
      },
      redesigns: {
        deleted: 'Dec 2026',
        why: 'Three earlier tries at this site: empty rooms in dither and ASCII, a building you descend one floor per section, and a 3D server rack.',
        kept: 'The copy, and the live lab data, which moved to the Activity Monitor.',
      },
      terrariaform: {
        deleted: '2025',
        why: "A tModLoader server deployed with Terraform. I was using the wrong tools for the problem, and the architecture I wanted didn't hold up that way.",
        kept: "It's where I learned EC2, Terraform and my first pieces of AWS, which I later used in production.",
      },
      search: {
        deleted: '2026',
        why: 'A crawler in Python to index a puzzle and cipher site, so I could build my own search on top of it.',
        kept: 'The crawler. The search engine never came.',
      },
      jarvis: {
        deleted: '2025',
        why: 'A personal assistant idea, with a desktop client. Too much scope for the time I had.',
        kept: 'Pepper does some of it now.',
      },
      glsl: {
        deleted: '2025',
        why: 'Shaders, studied for an internal talk.',
        kept: 'glsl-self-study.',
      },
      jquery: {
        deleted: 'Oct 2024',
        why: 'Two years of it at Allinsys, including a drag-and-drop editor for e-mail templates, with inline styles everywhere because e-mail clients demand it.',
        kept: 'Knowing what the DOM does under every framework.',
      },
      grunt: {
        deleted: 'Oct 2024',
        why: 'The build tool from the Allinsys days.',
        kept: 'Nothing. Bundlers took over.',
      },
      php: {
        deleted: 'Oct 2024',
        why: 'A bit of PHP, in my own words.',
        kept: "That's all I'll say.",
      },
      vscode: {
        deleted: 'Not yet',
        why: 'Still installed.',
        kept: 'The settings sync, just in case.',
      },
      segfault: {
        deleted: 'FAM, 2025',
        why: 'A segfault from a university assignment in C.',
        kept: 'Pointers.',
      },
    },
  },
  about: {
    description:
      'About Fernando Petri: how I got into programming, what I studied and what I like outside work.',
    fields: {
      engineer: 'Engineer',
      role: 'Role',
      location: 'Location',
      languages: 'Languages',
      shell: 'Shell',
    },
    values: {
      role: 'Software engineer, fullstack',
      location: 'Brazil, UTC-3',
      languages: 'Portuguese, English',
      shell: 'fish',
    },
  },
}
