type Vector = { x: number; y: number }

/** A point of the cable. Where it was a moment ago says how fast it is going. */
type Knot = Vector & { last: Vector; rest: Vector }

type End = {
  knot: Knot
  neighbor: Knot
  plug: HTMLElement
  /** How long after the first end this one comes loose, or goes in. */
  delay: number
  isDone: boolean
}

type Rope = {
  knots: readonly Knot[]
  lengths: readonly number[]
  ends: readonly End[]
  /** The end that is out of the window. A cable that goes back into the device has none. */
  far?: Knot
  /** The way out of the socket. */
  away: Vector
  gravity: number
  paths: readonly SVGPathElement[]
  shape: string
  /** Turns pixels into the units of the drawing. */
  scale: Vector
  frame: number
}

const linkCount = 16
const stepSeconds = 1 / 240
const stiffness = 10
/* A cable remembers its shape: these are the stretches that try to keep it, in links. */
const memorySpans = [2, 4, 7]
const memoryStrength = 0.35
/* How much of its own movement a knot gives to the ones beside it, so waves die at once. */
const smoothing = 0.45
const gravityPull = 2000
const tugSeconds = 0.11
const tugLength = 10
const secondEndDelay = 0.17
const outSeconds = 1.6
const travelSeconds = 0.3
const fitSeconds = 0.4
const backSeconds = 1.1

const ropes = new WeakMap<HTMLElement, Rope>()

const mix = (from: number, to: number, amount: number): number => from + (to - from) * amount
const easeOut = (amount: number): number => 1 - (1 - Math.min(1, Math.max(0, amount))) ** 3

const place = (knot: Knot, x: number, y: number): void => {
  knot.x = x
  knot.y = y
}

/** Takes the cable as it is drawn and makes a chain of knots that follows it. */
const createRope = (cable: HTMLElement): Rope | undefined => {
  const svg = cable.querySelector('svg')
  const paths = [...(svg?.querySelectorAll('path') ?? [])]
  const plugs = [...cable.querySelectorAll<HTMLElement>('[data-cable-plug]')]
  const [path] = paths

  if (!svg || !path) {
    return undefined
  }

  const { width, height } = getComputedStyle(svg)
  const scale = { x: 100 / parseFloat(width), y: 100 / parseFloat(height) }
  const total = path.getTotalLength()
  const knots = Array.from({ length: linkCount + 1 }, (_, index): Knot => {
    const point = path.getPointAtLength((total * index) / linkCount)
    const rest = { x: point.x / scale.x, y: point.y / scale.y }

    return { ...rest, last: { ...rest }, rest }
  })
  const chains = [knots, knots.toReversed()]
  const { side } = cable.dataset
  const isUpright = side === 'top' || side === 'front'

  return {
    knots,
    lengths: knots.slice(1).map(({ x, y }, index) => {
      const before = knots[index]

      return before ? Math.hypot(x - before.x, y - before.y) : 0
    }),
    ends: plugs.flatMap((plug, index) => {
      const [knot, , neighbor] = chains[index] ?? []

      return knot && neighbor
        ? [{ knot, neighbor, plug, delay: index * secondEndDelay, isDone: false }]
        : []
    }),
    far: plugs.length === 1 ? knots.at(-1) : undefined,
    away: isUpright ? { x: 0, y: -1 } : { x: -1, y: 0 },
    /* The ones at the front are drawn upside down. */
    gravity: side === 'front' ? -gravityPull : gravityPull,
    paths,
    shape: path.getAttribute('d') ?? '',
    scale,
    frame: 0,
  }
}

/** Keeps the length of the cable, and most of its shape, around the knots that are held. */
const tighten = ({ knots, lengths }: Rope, held: ReadonlySet<Knot>): void => {
  const pull = (from: Knot, to: Knot, length: number, amount: number): void => {
    const distance = Math.hypot(to.x - from.x, to.y - from.y) || 1
    const share = ((distance - length) / distance) * amount
    const fromWeight = held.has(from) ? 0 : held.has(to) ? 1 : 0.5
    const toWeight = held.has(to) ? 0 : 1 - fromWeight
    const x = (to.x - from.x) * share
    const y = (to.y - from.y) * share

    place(from, from.x + x * fromWeight, from.y + y * fromWeight)
    place(to, to.x - x * toWeight, to.y - y * toWeight)
  }

  for (let round = 0; round < stiffness; round += 1) {
    knots.forEach((knot, index) => {
      const next = knots[index + 1]

      if (next) {
        pull(knot, next, lengths[index] ?? 0, 1)
      }

      memorySpans.forEach((span) => {
        const other = knots[index + span]

        if (other) {
          const { rest } = knot
          const length = Math.hypot(other.rest.x - rest.x, other.rest.y - rest.y)
          pull(knot, other, length, memoryStrength)
        }
      })
    })
  }
}

/** Moves the knots that nobody holds. With `spring` they also go back to where they belong. */
const fall = (
  { knots }: Rope,
  held: ReadonlySet<Knot>,
  gravity: number,
  drag: number,
  spring = 0,
): void => {
  const speeds = knots.map(({ x, y, last }) => ({ x: x - last.x, y: y - last.y }))

  knots.forEach((knot, index) => {
    const { x, y, rest } = knot
    const speed = speeds[index] ?? { x: 0, y: 0 }
    /* The knot at an end only has one beside it, and follows that one. */
    const before = speeds[index - 1] ?? speeds[index + 1] ?? speed
    const after = speeds[index + 1] ?? before
    const speedX = mix(speed.x, (before.x + after.x) / 2, smoothing)
    const speedY = mix(speed.y, (before.y + after.y) / 2, smoothing)

    if (!held.has(knot)) {
      const time = stepSeconds ** 2
      const keep = 1 - drag * stepSeconds

      place(
        knot,
        x + speedX * keep + (rest.x - x) * spring * time,
        y + speedY * keep + ((rest.y - y) * spring + gravity) * time,
      )
    }

    knot.last = { x, y }
  })
}

/** `turn` is how much the plug follows the cable, from 0 in a straight hand to 1 in the air. */
const drawPlug = ({ knot, neighbor, plug }: End, turn: number): void => {
  const now = Math.atan2(knot.y - neighbor.y, knot.x - neighbor.x)
  const still = Math.atan2(knot.rest.y - neighbor.rest.y, knot.rest.x - neighbor.rest.x)
  const difference = Math.atan2(Math.sin(now - still), Math.cos(now - still))

  plug.style.transform = `translate(${knot.x - knot.rest.x}px, ${knot.y - knot.rest.y}px) rotate(${difference * turn}rad)`
}

const drawCable = ({ knots, paths, scale }: Rope): void => {
  const write = (x: number, y: number): string =>
    `${(x * scale.x).toFixed(2)} ${(y * scale.y).toFixed(2)}`
  const curves = knots.slice(1, -1).map((knot, index) => {
    const next = knots[index + 2] ?? knot

    return `Q${write(knot.x, knot.y)} ${write((knot.x + next.x) / 2, (knot.y + next.y) / 2)}`
  })
  const [first] = knots
  const last = knots.at(-1)

  if (first && last) {
    const shape = `M${write(first.x, first.y)}${curves.join('')}L${write(last.x, last.y)}`
    paths.forEach((path) => path.setAttribute('d', shape))
  }
}

/** Runs `move` for each step of time until `seconds` have passed, and then puts the drawing back. */
const play = (
  cable: HTMLElement,
  rope: Rope,
  seconds: number,
  move: (time: number) => void,
  onEnd: () => void,
): void => {
  let time = 0
  let before = performance.now()

  const next = (now: number): void => {
    const until = time + Math.min(0.05, (now - before) / 1000)
    before = now

    while (time < until) {
      time += stepSeconds
      move(time)
    }

    drawCable(rope)

    if (time < seconds) {
      rope.frame = requestAnimationFrame(next)
      return
    }

    ropes.delete(cable)
    rope.paths.forEach((path) => path.setAttribute('d', rope.shape))
    rope.ends.forEach(({ plug }) => plug.style.removeProperty('transform'))
    onEnd()
  }

  cancelAnimationFrame(rope.frame)
  ropes.set(cable, rope)
  rope.ends.forEach((end) => {
    end.isDone = false
  })
  rope.frame = requestAnimationFrame(next)
}

/** The plug resists, comes loose, and the cable falls out of the window. */
export const pullOut = (cable: HTMLElement, onLoose: () => void, onEnd: () => void): void => {
  const rope = ropes.get(cable) ?? createRope(cable)

  if (!rope) {
    return
  }

  const { away, ends, far, gravity } = rope

  play(
    cable,
    rope,
    outSeconds,
    (time) => {
      const held = new Set<Knot>(far ? [far] : [])

      ends.forEach((end) => {
        const { knot, delay } = end
        const tug = (time - delay) / tugSeconds

        if (tug < 1) {
          const length = tugLength * Math.max(0, tug) ** 2
          held.add(knot)
          place(knot, knot.rest.x + away.x * length, knot.rest.y + away.y * length)
          return
        }

        if (!end.isDone) {
          end.isDone = true
          onLoose()
          /* It jumps back when it lets go. */
          knot.last = {
            x: knot.x - (away.x * 240 + away.y * 40) * stepSeconds,
            y: knot.y - (away.y * 240 - Math.sign(gravity) * 80) * stepSeconds,
          }
        }
      })

      if (far) {
        const gone = Math.max(0, time - tugSeconds - 0.14) ** 2 * 800
        place(far, far.rest.x + away.x * gone, far.rest.y + away.y * gone)
      }

      fall(rope, held, ends.some(({ isDone }) => isDone) ? gravity : gravity / 5, 0.9)
      tighten(rope, held)
      ends.forEach((end) => drawPlug(end, end.isDone ? 1 : 0))
    },
    onEnd,
  )
}

/** The cable comes from outside, goes into the socket and settles without swinging. */
export const pushIn = (cable: HTMLElement, onFit: () => void, onEnd: () => void): void => {
  const flying = ropes.get(cable)
  const rope = flying ?? createRope(cable)

  if (!rope) {
    return
  }

  const { away, ends, far, gravity, knots } = rope

  if (!flying) {
    knots.forEach((knot) => {
      place(knot, knot.rest.x + away.x * 280, knot.rest.y + away.y * 280 + gravity / 20)
      knot.last = { x: knot.x, y: knot.y }
    })
  }

  const starts = new Map(knots.map((knot) => [knot, { x: knot.x, y: knot.y }]))

  play(
    cable,
    rope,
    backSeconds,
    (time) => {
      const held = new Set<Knot>(far ? [far] : [])
      const settled = easeOut((time - travelSeconds) / 0.5)

      ends.forEach((end) => {
        const { knot, delay } = end
        const start = starts.get(knot) ?? knot.rest
        const passed = time - delay
        const travel = easeOut(passed / travelSeconds)
        const isNear = passed > travelSeconds + 0.05
        const push = isNear
          ? Math.min(1, (passed - travelSeconds - 0.05) / (fitSeconds - travelSeconds - 0.05))
          : 0
        const length = tugLength * (1 - push ** 2)

        held.add(knot)
        place(
          knot,
          mix(start.x, knot.rest.x + away.x * length, travel),
          mix(start.y, knot.rest.y + away.y * length, travel),
        )

        if (push === 1 && !end.isDone) {
          end.isDone = true
          onFit()
        }
      })

      if (far) {
        const start = starts.get(far) ?? far.rest
        const travel = easeOut(time / travelSeconds)
        place(far, mix(start.x, far.rest.x, travel), mix(start.y, far.rest.y, travel))
      }

      fall(rope, held, gravity * (1 - settled), mix(16, 44, settled), mix(60, 480, settled))
      tighten(rope, held)
      ends.forEach((end) => drawPlug(end, (1 - easeOut((time - end.delay) / travelSeconds)) * 0.6))
    },
    onEnd,
  )
}
