export type TerminalCommandId =
  | 'help'
  | 'whoami'
  | 'ls'
  | 'cat'
  | 'open'
  | 'projects'
  | 'stack'
  | 'wakapi'
  | 'lab'
  | 'agents'
  | 'neofetch'
  | 'contact'
  | 'date'
  | 'sudo'
  | 'rm'
  | 'hire'
  | 'clear'
  | 'exit'

export type TerminalApp = {
  id: string
  label: string
  href: string
}
