import type { IconId } from './desktop.types'
import type { Strings } from './i18n.types'

export type PaletteGroupId = keyof Strings['desktop']['palette']['groups']

export type PaletteAction = 'copy-email' | 'theme' | 'close-window'

export type PaletteTarget =
  | { kind: 'link'; href: string; isExternal: boolean }
  | { kind: 'action'; action: PaletteAction; when?: 'light' | 'dark' }

export type PaletteItem = {
  id: string
  group: PaletteGroupId
  label: string
  icon: IconId
  keywords: string
  target: PaletteTarget
}
