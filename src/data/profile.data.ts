import type { ProfileLink } from '@/types/content.types'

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
    href: `${profile.blogUrl}/{language}/`,
    mark: 'rss',
  },
]
