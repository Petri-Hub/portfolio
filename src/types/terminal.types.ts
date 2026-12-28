export type TerminalCommandId =
  | 'help'
  | 'whoami'
  | 'ls'
  | 'cat'
  | 'open'
  | 'projects'
  | 'repos'
  | 'stack'
  | 'wakapi'
  | 'lab'
  | 'agents'
  | 'neofetch'
  | 'contact'
  | 'theme'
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
