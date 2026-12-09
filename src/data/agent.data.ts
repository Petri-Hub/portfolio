import type { AgentRecord } from '@/types/content.types'

export const agents: readonly AgentRecord[] = [
  {
    id: 'pepper',
    name: 'Pepper',
    tint: '#c01f29',
    botLogin: 'pepper-petri-s-bot[bot]',
    wakapiUser: 'Pepper',
    repositoryUrl: 'https://github.com/Petri-Hub/pepper',
  },
  {
    id: 'lemon',
    name: 'Lemon',
    tint: '#b9bd2c',
    botLogin: 'lemon-podcast-3-0-s-bot[bot]',
    wakapiUser: 'Lemon',
    repositoryUrl: 'https://github.com/Petri-Hub/roblox-with-swe',
  },
]
