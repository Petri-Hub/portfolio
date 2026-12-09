export type TopographyPalette = {
  background: string
  inkRgb: string
  accent: string
}

const PERMUTATION_SEED = 3
const PERMUTATION_MULTIPLIER = 16807
const PERMUTATION_MODULUS = 2147483647
const CONTOUR_LEVELS = 16
const CONTOUR_BASE = -0.66
const CONTOUR_RANGE = 1.32
const ACCENT_LEVEL = 9
const MAJOR_LEVEL_INTERVAL = 5
const MIN_MARGIN_WIDTH = 400
const GRID_SPACING = 160

const createPermutation = (): number[] => {
  const table = Array.from({ length: 256 }, (_, index) => index)
  let seed = PERMUTATION_SEED

  for (let index = 255; index > 0; index -= 1) {
    seed = (seed * PERMUTATION_MULTIPLIER) % PERMUTATION_MODULUS
    const swapIndex = seed % (index + 1)
    const current = table[index]
    const target = table[swapIndex]

    if (current !== undefined && target !== undefined) {
      table[index] = target
      table[swapIndex] = current
    }
  }

  return [...table, ...table]
}

const permutation = createPermutation()

const fade = (value: number): number => {
  return value * value * value * (value * (value * 6 - 15) + 10)
}

const lerp = (start: number, end: number, amount: number): number => {
  return start + (end - start) * amount
}

const gradient = (hash: number, x: number, y: number, z: number): number => {
  const code = hash & 15
  const u = code < 8 ? x : y
  const v = code < 4 ? y : code === 12 || code === 14 ? x : z

  return ((code & 1) === 1 ? -u : u) + ((code & 2) === 2 ? -v : v)
}

const permAt = (index: number): number => {
  return permutation[index] ?? 0
}

const noise3d = (xInput: number, yInput: number, zInput: number): number => {
  const xFloor = Math.floor(xInput)
  const yFloor = Math.floor(yInput)
  const zFloor = Math.floor(zInput)
  const xIndex = xFloor & 255
  const yIndex = yFloor & 255
  const zIndex = zFloor & 255
  const x = xInput - xFloor
  const y = yInput - yFloor
  const z = zInput - zFloor
  const u = fade(x)
  const v = fade(y)
  const w = fade(z)

  const a = permAt(xIndex) + yIndex
  const aa = permAt(a) + zIndex
  const ab = permAt(a + 1) + zIndex
  const b = permAt(xIndex + 1) + yIndex
  const ba = permAt(b) + zIndex
  const bb = permAt(b + 1) + zIndex

  return lerp(
    lerp(
      lerp(gradient(permAt(aa), x, y, z), gradient(permAt(ba), x - 1, y, z), u),
      lerp(gradient(permAt(ab), x, y - 1, z), gradient(permAt(bb), x - 1, y - 1, z), u),
      v,
    ),
    lerp(
      lerp(gradient(permAt(aa + 1), x, y, z - 1), gradient(permAt(ba + 1), x - 1, y, z - 1), u),
      lerp(
        gradient(permAt(ab + 1), x, y - 1, z - 1),
        gradient(permAt(bb + 1), x - 1, y - 1, z - 1),
        u,
      ),
      v,
    ),
    w,
  )
}

const sampleElevation = (x: number, y: number, z: number): number => {
  return noise3d(x, y, z) * 0.75 + noise3d(x * 2.3 + 7, y * 2.3, z * 1.4) * 0.25
}

export const drawTopography = (
  context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  width: number,
  height: number,
  timeSeconds: number,
  palette: TopographyPalette,
): void => {
  context.fillStyle = palette.background
  context.fillRect(0, 0, width, height)

  const cellSize = Math.max(8, width / 110)
  const columns = Math.ceil(width / cellSize) + 1
  const rows = Math.ceil(height / cellSize) + 1
  const scale = 3.2 / width
  const z = timeSeconds * 0.012
  const field = new Float32Array(columns * rows)

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      field[row * columns + col] = sampleElevation(
        col * cellSize * scale,
        row * cellSize * scale,
        z,
      )
    }
  }

  const step = CONTOUR_RANGE / CONTOUR_LEVELS
  const minorPath = new Path2D()
  const majorPath = new Path2D()
  const accentPath = new Path2D()

  for (let row = 0; row < rows - 1; row += 1) {
    for (let col = 0; col < columns - 1; col += 1) {
      const topLeft = field[row * columns + col] ?? 0
      const topRight = field[row * columns + col + 1] ?? 0
      const bottomRight = field[(row + 1) * columns + col + 1] ?? 0
      const bottomLeft = field[(row + 1) * columns + col] ?? 0
      const minElevation = Math.min(topLeft, topRight, bottomRight, bottomLeft)
      const maxElevation = Math.max(topLeft, topRight, bottomRight, bottomLeft)
      const firstLevel = Math.max(0, Math.ceil((minElevation - CONTOUR_BASE) / step))
      const lastLevel = Math.min(
        CONTOUR_LEVELS - 1,
        Math.floor((maxElevation - CONTOUR_BASE) / step),
      )

      if (firstLevel > lastLevel) {
        continue
      }

      const x0 = col * cellSize
      const y0 = row * cellSize

      for (let level = firstLevel; level <= lastLevel; level += 1) {
        const threshold = CONTOUR_BASE + level * step
        const state =
          (topLeft > threshold ? 8 : 0) |
          (topRight > threshold ? 4 : 0) |
          (bottomRight > threshold ? 2 : 0) |
          (bottomLeft > threshold ? 1 : 0)

        if (state === 0 || state === 15) {
          continue
        }

        const path =
          level === ACCENT_LEVEL
            ? accentPath
            : level % MAJOR_LEVEL_INTERVAL === 0
              ? majorPath
              : minorPath

        const topX = x0 + cellSize * ((threshold - topLeft) / (topRight - topLeft))
        const rightY = y0 + cellSize * ((threshold - topRight) / (bottomRight - topRight))
        const bottomX = x0 + cellSize * ((threshold - bottomLeft) / (bottomRight - bottomLeft))
        const leftY = y0 + cellSize * ((threshold - topLeft) / (bottomLeft - topLeft))

        if (state === 1 || state === 14) {
          path.moveTo(x0, leftY)
          path.lineTo(bottomX, y0 + cellSize)
        } else if (state === 2 || state === 13) {
          path.moveTo(bottomX, y0 + cellSize)
          path.lineTo(x0 + cellSize, rightY)
        } else if (state === 3 || state === 12) {
          path.moveTo(x0, leftY)
          path.lineTo(x0 + cellSize, rightY)
        } else if (state === 4 || state === 11) {
          path.moveTo(topX, y0)
          path.lineTo(x0 + cellSize, rightY)
        } else if (state === 6 || state === 9) {
          path.moveTo(topX, y0)
          path.lineTo(bottomX, y0 + cellSize)
        } else if (state === 7 || state === 8) {
          path.moveTo(x0, leftY)
          path.lineTo(topX, y0)
        } else if (state === 5) {
          path.moveTo(x0, leftY)
          path.lineTo(topX, y0)
          path.moveTo(bottomX, y0 + cellSize)
          path.lineTo(x0 + cellSize, rightY)
        } else if (state === 10) {
          path.moveTo(topX, y0)
          path.lineTo(x0 + cellSize, rightY)
          path.moveTo(x0, leftY)
          path.lineTo(bottomX, y0 + cellSize)
        }
      }
    }
  }

  context.lineWidth = 0.7
  context.strokeStyle = `rgba(${palette.inkRgb}, 0.075)`
  context.stroke(minorPath)

  context.lineWidth = 1
  context.strokeStyle = `rgba(${palette.inkRgb}, 0.16)`
  context.stroke(majorPath)

  context.globalAlpha = 0.38
  context.strokeStyle = palette.accent
  context.stroke(accentPath)
  context.globalAlpha = 1

  if (width < MIN_MARGIN_WIDTH) {
    return
  }

  context.strokeStyle = `rgba(${palette.inkRgb}, 0.08)`
  context.fillStyle = `rgba(${palette.inkRgb}, 0.18)`
  context.lineWidth = 1
  context.font = '500 10px ui-monospace, monospace'
  context.beginPath()

  for (let x = GRID_SPACING; x < width; x += GRID_SPACING) {
    for (let y = GRID_SPACING; y < height; y += GRID_SPACING) {
      context.moveTo(x - 5, y)
      context.lineTo(x + 5, y)
      context.moveTo(x, y - 5)
      context.lineTo(x, y + 5)
    }
  }

  context.stroke()

  for (let x = GRID_SPACING, offset = 0; x < width; x += GRID_SPACING, offset += 1) {
    const minutes = String(18 + offset).padStart(2, '0')
    context.fillText(`47°${minutes}′W`, x + 4, height - 10)
  }
}
