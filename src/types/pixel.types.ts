import type { AgentId, DocsSectionId } from './content.types'

export type PixelIconId =
  | DocsSectionId
  | AgentId
  | 'resume'
  | 'contact'
  | 'blog'
  | 'terminal'
  | 'trash'
  | 'repositories'
  | 'apps'
  | 'crow'
  | 'sun'
  | 'moon'
  | 'search'
  | 'menu'
  | 'close'
  | 'github'
  | 'linkedin'

/** A place on a dot display, lit or not. */
export type Dot = { x: number; y: number; isOn: boolean }

/** A picture drawn in squares. Each letter of the rows is one of the colors. */
export type PixelDrawing = {
  rows: readonly string[]
  colors: Record<string, string>
}

/** Something glued to the device. */
export type StickerDrawing = PixelDrawing & {
  /** In degrees. */
  tilt: number
}
