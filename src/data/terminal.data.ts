import type { TerminalCommandId } from '@/types/terminal.types'

export const terminalCommands: readonly TerminalCommandId[] = [
  'help',
  'whoami',
  'ls',
  'cat',
  'open',
  'projects',
  'stack',
  'wakapi',
  'lab',
  'agents',
  'neofetch',
  'contact',
  'date',
  'sudo',
  'rm',
  'hire',
  'clear',
  'exit',
]

export const terminalFiles = ['about.txt'] as const
