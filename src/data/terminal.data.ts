import type { TerminalCommandId } from '@/types/terminal.types'

export const terminalCommands: readonly TerminalCommandId[] = [
  'help',
  'whoami',
  'ls',
  'cat',
  'open',
  'projects',
  'repos',
  'stack',
  'wakapi',
  'lab',
  'agents',
  'neofetch',
  'contact',
  'theme',
  'date',
  'sudo',
  'rm',
  'hire',
  'clear',
  'exit',
]

export const terminalFiles = ['about.txt'] as const
