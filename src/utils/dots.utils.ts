import type { Dot } from '@/types/pixel.types'

export const dotRows = 7

/** Lays a text out on a dot display, with one empty column between characters. */
export const toDots = (
  text: string,
  glyphs: Readonly<Record<string, readonly string[]>>,
): { columns: number; dots: readonly Dot[] } => {
  const shapes = [...text].flatMap((character) => {
    const shape = glyphs[character]

    return shape ? [shape] : []
  })
  let start = 0
  const dots = shapes.flatMap((shape) => {
    const left = start
    start += (shape[0]?.length ?? 0) + 1

    return shape.flatMap((row, y) =>
      [...row].flatMap((mark, x) => (mark === ' ' ? [] : [{ x: left + x, y, isOn: mark === '#' }])),
    )
  })

  return { columns: Math.max(start - 1, 0), dots }
}

/** Hours and minutes in few characters, such as `42h 25m`, or only the minutes under an hour. */
export const toShortDuration = (seconds: number): string => {
  const minutes = Math.round(seconds / 60)
  const hours = Math.floor(minutes / 60)

  return hours === 0 ? `${minutes}m` : `${hours}h ${minutes % 60}m`
}
