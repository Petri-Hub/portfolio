import { getElevation } from '@/utils/topography.utils'

type RevealLook = {
  /** Red, green and blue, separated by commas. */
  ink: string
  accent: string
  font: string
}

type Reveal = {
  /** Fits the canvas and draws it at rest. What `cover` hides is left out. */
  paint: (look: RevealLook, cover: DOMRect | undefined) => void
  /** Turns the dots around a place into characters, which go back to dots on their own. */
  touch: (x: number, y: number) => void
}

const cell = 14
const radius = 118
const stayMs = 520
const fadeMs = 900
/** From the lowest to the highest part of each step of the hidden map. */
const characters = [...'.:-=+*#%@']
const steps = 5
/** How many tones a character fades through. */
const shades = 10

/** Always the same number for the same cell, which makes the edge of the circle uneven. */
const scatter = (index: number): number => {
  const value = Math.sin(index * 12.9898) * 43758.5453

  return value - Math.floor(value)
}

export const createReveal = (canvas: HTMLCanvasElement): Reveal => {
  const context = canvas.getContext('2d')
  /** The cells that show a character, with when they were last touched and how much they show. */
  const touched = new Map<
    number,
    { at: number; strength: number; drawn: number; mark: string; isAccent: boolean }
  >()
  let look: RevealLook | undefined
  let covered: DOMRect | undefined
  let columns = 0
  let frame = 0
  let waiting: { x: number; y: number } | undefined
  let last: { x: number; y: number; at: number } | undefined

  const drawCell = (index: number, shown: number, mark: string, isAccent: boolean): void => {
    if (!context || !look) {
      return
    }

    const left = (index % columns) * cell
    const top = Math.floor(index / columns) * cell
    context.clearRect(left, top, cell, cell)

    if (shown < 1) {
      context.fillStyle = `rgba(${look.ink}, ${0.2 * (1 - shown)})`
      context.beginPath()
      context.arc(left + cell / 2, top + cell / 2, 1, 0, Math.PI * 2)
      context.fill()
    }

    if (shown > 0) {
      context.fillStyle = `rgba(${isAccent ? look.accent : look.ink}, ${(isAccent ? 0.95 : 0.62) * shown})`
      context.fillText(mark, left + cell / 2, top + cell / 2 + 0.5)
    }
  }

  const draw = (now: number): void => {
    if (waiting) {
      follow(waiting.x, waiting.y, now)
      waiting = undefined
    }

    touched.forEach((state, index) => {
      const faded = Math.min(1, Math.max(0, now - state.at - stayMs) / fadeMs)
      const shown = Math.round(state.strength * (1 - faded) * shades) / shades

      if (shown !== state.drawn) {
        drawCell(index, shown, state.mark, state.isAccent)
        state.drawn = shown
      }

      if (faded === 1) {
        touched.delete(index)
      }
    })
    /* Nothing runs while the mouse is still. */
    frame = touched.size > 0 ? requestAnimationFrame(draw) : 0
  }

  const isCovered = (x: number, y: number): boolean =>
    covered !== undefined &&
    x > covered.left + cell &&
    x < covered.right - cell &&
    y > covered.top + cell &&
    y < covered.bottom - cell

  const reveal = (centerX: number, centerY: number, now: number): void => {
    const rows = Math.ceil(canvas.clientHeight / cell)
    const scale = 3.2 / canvas.clientWidth

    for (
      let row = Math.max(0, Math.floor((centerY - radius) / cell));
      row <= Math.min(rows - 1, Math.floor((centerY + radius) / cell));
      row += 1
    ) {
      for (
        let column = Math.max(0, Math.floor((centerX - radius) / cell));
        column <= Math.min(columns - 1, Math.floor((centerX + radius) / cell));
        column += 1
      ) {
        const index = row * columns + column
        const [x, y] = [(column + 0.5) * cell, (row + 0.5) * cell]
        const edge = radius * (0.62 + 0.38 * scatter(index))
        const strength = Math.min(1, (edge - Math.hypot(x - centerX, y - centerY)) / 26)

        if (strength <= 0 || isCovered(x, y)) {
          continue
        }

        const known = touched.get(index)

        if (known) {
          known.strength = now - known.at < stayMs ? Math.max(strength, known.strength) : strength
          known.at = now
        } else {
          const height = (getElevation(x * scale, y * scale, now / 22000) + 0.66) / 1.32
          const step = Math.min(0.999, Math.max(0, height)) * steps
          touched.set(index, {
            at: now,
            strength,
            drawn: -1,
            mark: characters[Math.floor((step % 1) * characters.length)] ?? '.',
            isAccent: Math.floor(step) === 2 && step % 1 > 0.78,
          })
        }
      }
    }
  }

  const follow = (x: number, y: number, now: number): void => {
    /* A fast mouse skips places, so the way between them is filled in. */
    const from = last && now - last.at < 120 ? last : { x, y }
    const parts = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (radius / 2)))

    for (let part = 1; part <= parts; part += 1) {
      const amount = part / parts
      reveal(from.x + (x - from.x) * amount, from.y + (y - from.y) * amount, now)
    }

    last = { x, y, at: now }
  }

  return {
    paint: (next, cover) => {
      const { clientWidth: width, clientHeight: height } = canvas

      if (!context || width === 0) {
        return
      }

      const ratio = window.devicePixelRatio
      look = next
      covered = cover
      columns = Math.ceil(width / cell)
      touched.clear()
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.scale(ratio, ratio)
      context.font = next.font
      context.textAlign = 'center'
      context.textBaseline = 'middle'

      for (let index = 0; index < columns * Math.ceil(height / cell); index += 1) {
        drawCell(index, 0, '', false)
      }
    },
    touch: (x, y) => {
      const isFar =
        covered !== undefined &&
        x > covered.left + radius &&
        x < covered.right - radius &&
        y > covered.top + radius &&
        y < covered.bottom - radius

      if (canvas.clientWidth > 0 && look && !isFar) {
        waiting = { x, y }
        frame ||= requestAnimationFrame(draw)
      }
    },
  }
}
