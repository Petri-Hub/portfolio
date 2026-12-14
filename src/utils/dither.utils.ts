export type DitherKind = 'drift' | 'blob'

export type DitherInk = readonly [number, number, number]

const bayerSize = 8

const createBayerThresholds = (size: number): number[] => {
  let matrix = [[0]]

  while (matrix.length < size) {
    const half = matrix.length
    const next = Array.from({ length: half * 2 }, () => new Array<number>(half * 2).fill(0))

    matrix.forEach((row, y) => {
      row.forEach((value, x) => {
        const base = value * 4
        const top = next[y]
        const bottom = next[y + half]

        if (top && bottom) {
          top[x] = base
          top[x + half] = base + 2
          bottom[x] = base + 3
          bottom[x + half] = base + 1
        }
      })
    })

    matrix = next
  }

  return matrix.flat().map((value) => (value + 0.5) / (size * size))
}

const thresholds = createBayerThresholds(bayerSize)

const clamp = (value: number): number => Math.min(1, Math.max(0, value))

const getDriftLevel = (x: number, y: number, width: number, height: number, time: number) => {
  const distance = Math.hypot(width - x, y) / Math.hypot(width, height)
  const fade = clamp(1 - distance * 1.5)
  const wave =
    0.5 + 0.5 * Math.sin(x * 0.11 + time * 0.5) * Math.sin(y * 0.13 - time * 0.35 + x * 0.03)

  return clamp(fade * (0.55 + 0.45 * wave))
}

const getBlobLevel = (x: number, y: number, width: number, height: number, time: number) => {
  const reach = Math.min(width, height) * 0.5
  const large = reach * (0.88 + 0.12 * Math.sin(time * 1.2))
  const small = reach * 0.6 * (0.88 + 0.12 * Math.sin(time * 1.2 + 2))
  const first = 1 - Math.hypot(x - width * 0.72, y - height * 0.5) / large
  const second = 1 - Math.hypot(x - width * 0.4, y - height * 0.65) / small

  return clamp(Math.max(first, second))
}

export const paintDither = (
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  time: number,
  kind: DitherKind,
  ink: DitherInk,
): void => {
  const getLevel = kind === 'drift' ? getDriftLevel : getBlobLevel

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const threshold = thresholds[(y % bayerSize) * bayerSize + (x % bayerSize)] ?? 1
      const isOn = getLevel(x, y, width, height, time) > threshold
      const offset = (y * width + x) * 4

      pixels[offset] = ink[0]
      pixels[offset + 1] = ink[1]
      pixels[offset + 2] = ink[2]
      pixels[offset + 3] = isOn ? 255 : 0
    }
  }
}

export const isDitherKind = (value: unknown): value is DitherKind => {
  return value === 'drift' || value === 'blob'
}
