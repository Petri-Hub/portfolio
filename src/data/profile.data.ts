import type { ProfileLink, StackGroupId, Technology } from '@/types/content.types'

export const profile = {
  name: 'Fernando Petri',
  email: 'fernando.petri01@gmail.com',
  timezone: 'America/Sao_Paulo',
  careerStartYear: 2022,
  careerStartMonth: 7,
  githubHandle: 'Petri-Hub',
  githubUrl: 'https://github.com/Petri-Hub',
  linkedinUrl: 'https://www.linkedin.com/in/fernando-petri/',
  blogUrl: 'https://blog.petri.zip',
  notebookUrl: 'https://github.com/Petri-Hub/notebook',
  skillsUrl: 'https://github.com/Petri-Hub/my-skills',
  globalsUrl: 'https://weareglobals.com',
  portfolioCommitsUrl: 'https://github.com/Petri-Hub/portfolio/commits',
  labStatusUrl: 'https://lab-health.petri.zip/',
  labRepositoryUrl: 'https://github.com/Petri-Hub/lab',
}

export const profileLinks: readonly ProfileLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    href: profile.githubUrl,
    mark: 'github',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: profile.linkedinUrl,
    mark: 'linkedin',
  },
  {
    id: 'blog',
    name: 'Blog',
    href: `${profile.blogUrl}/`,
    mark: 'rss',
  },
]

export const readmeTechnologies: readonly {
  groupId: Exclude<StackGroupId, 'observability'>
  items: readonly Technology[]
}[] = [
  {
    groupId: 'languages',
    items: [
      { label: 'Java', mark: 'openjdk' },
      { label: 'TypeScript', mark: 'typescript' },
      { label: 'Python', mark: 'python' },
    ],
  },
  {
    groupId: 'frameworks',
    items: [
      { label: 'Quarkus', mark: 'quarkus' },
      { label: 'NestJS', mark: 'nestjs' },
      { label: 'Next.js', mark: 'nextdotjs' },
      { label: 'React Native', mark: 'react' },
    ],
  },
  {
    groupId: 'infrastructure',
    items: [
      { label: 'AWS', mark: 'aws' },
      { label: 'Kubernetes', mark: 'kubernetes' },
      { label: 'Terraform', mark: 'terraform' },
      { label: 'Docker', mark: 'docker' },
    ],
  },
  {
    groupId: 'data',
    items: [
      { label: 'PostgreSQL', mark: 'postgresql' },
      { label: 'MongoDB', mark: 'mongodb' },
      { label: 'Redis', mark: 'redis' },
    ],
  },
]
