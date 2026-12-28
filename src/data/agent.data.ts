import type { AgentRecord } from '@/types/content.types'

export const agents: readonly AgentRecord[] = [
  {
    id: 'pepper',
    name: 'Pepper',
    tint: '#960f15',
    tintInk: '#ffffff',
    botLogin: 'pepper-petri-s-bot[bot]',
    repositoryUrl: 'https://github.com/Petri-Hub/pepper',
  },
  {
    id: 'lemon',
    name: 'Lemon',
    tint: '#b9bf2d',
    tintInk: '#10181a',
    botLogin: 'lemon-podcast-3-0-s-bot[bot]',
    repositoryUrl: 'https://github.com/Petri-Hub/roblox-with-swe',
  },
]
