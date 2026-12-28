import type { Strings } from './i18n.types'
import type { PixelIconId } from './pixel.types'

export type PaletteGroupId = keyof Strings['desktop']['palette']['groups']

type PaletteAction = 'copy-email' | 'theme' | 'close-window'

type PaletteTarget =
  | { kind: 'link'; href: string; isExternal: boolean }
  | { kind: 'action'; action: PaletteAction; when?: 'light' | 'dark' }

export type PaletteItem = {
  id: string
  group: PaletteGroupId
  label: string
  keywords: string
  target: PaletteTarget
  searchOnly?: boolean
} & ({ icon: PixelIconId } | { emoji: string })
