type Point = readonly [number, number]

/** How the crow is holding itself. Lengths are in the units of the drawing, about 70 for its size. */
export type CrowPose = {
  /** The middle of the body. */
  x: number
  y: number
  /** How far the body leans back, in degrees. */
  lean: number
  /** The moment of the wing beat, where a whole number is the top of it. */
  beat: number
  /** 0 with the wings open and 1 with them closed. */
  fold: number
  /** `trailing` in flight, `reaching` for the ground, or standing on it. */
  legs: 'trailing' | 'reaching' | 'standing'
  /** Where the ground is. */
  ground: number
  isBeakOpen: boolean
  isBlinking: boolean
}

/** The part of the scene that the crow is drawn in. */
const stage = { width: 112, height: 96 }

const degree = Math.PI / 180

/* The long feathers at the end of the wing, from the front one to the back one. */
const feathers = [
  { at: 0, length: 0.96, spread: -0.18 },
  { at: 0.2, length: 1.1, spread: 0.12 },
  { at: 0.4, length: 1.08, spread: 0.46 },
  { at: 0.6, length: 0.95, spread: 0.82 },
  { at: 0.8, length: 0.8, spread: 1.16 },
]

const mix = (from: number, to: number, amount: number): number => from + (to - from) * amount

const toPath = (points: readonly Point[]): Path2D => {
  const path = new Path2D()
  points.forEach(([x, y]) => path.lineTo(x, y))
  path.closePath()

  return path
}

/** `weight` is how much the belly hangs, which it does once the crow stands. */
const drawTorso = (context: CanvasRenderingContext2D, weight: number): void => {
  /* The tail, spread like a fan. */
  context.fill(
    toPath([
      [-11, -2],
      [-23, -2],
      [-33, 0],
      [-31, 2],
      [-34, 3.6],
      [-31, 5],
      [-32.5, 7.6],
      [-21, 6],
      [-9, 5],
    ]),
  )
  context.beginPath()
  context.moveTo(-16, 0)
  context.bezierCurveTo(-9, -6 - weight, 0, -7 - weight * 2, 6, -7 - weight * 2)
  context.bezierCurveTo(13, -6, 14 + weight * 2, 1, 10 + weight * 2, 4.5 + weight)
  context.bezierCurveTo(6, 8 + weight * 3, 0, 8.5 + weight * 3, -6, 7.5 + weight * 2)
  context.bezierCurveTo(-12, 6.6, -16, 4, -16, 0)
  context.fill()
}

/** Clears a thin line around a shape in front of the body, then fills it, so it stays readable. */
const fillApart = (context: CanvasRenderingContext2D, shape: Path2D, gap: number): void => {
  context.globalCompositeOperation = 'destination-out'
  context.lineWidth = gap
  context.lineJoin = 'round'
  context.stroke(shape)
  context.globalCompositeOperation = 'source-over'
  context.fill(shape)
}

const drawClosedWing = (context: CanvasRenderingContext2D, dot: number): void => {
  const wing = new Path2D()
  wing.moveTo(6, -5)
  wing.bezierCurveTo(0, -9.5, -12, -6.5, -25, 0)
  wing.lineTo(-20, 2)
  wing.lineTo(-23, 4)
  wing.lineTo(-12, 5.5)
  wing.bezierCurveTo(-3, 6.5, 6, 4, 6, -5)

  /* With large dots the line would cut the crow in two, and over the tail it would thin it. */
  if (dot < 2) {
    context.save()
    context.beginPath()
    context.rect(-15, -stage.height, stage.width, stage.height * 2)
    context.clip()
    fillApart(context, wing, 2.2)
    context.restore()
  }

  context.fill(wing)
}

/**
 * A wing seen from the side and slightly from above. The arm lifts first and the hand follows,
 * which is what makes a beat look like one. On the way up the wing folds a little.
 */
const drawOpenWing = (
  context: CanvasRenderingContext2D,
  { beat, fold }: CrowPose,
  isFar: boolean,
): void => {
  const turn = beat * Math.PI * 2
  const arm = mix(12 + 56 * Math.cos(turn), 10, fold) * degree
  const hand = mix(6 + 70 * Math.cos(turn - 0.8), -20, fold) * degree
  const bend = Math.max(-Math.sin(turn), fold, 0)
  const armLength = 12
  const handLength = mix(24, 17, bend)
  const [startX, startY] = isFar ? [5, -3] : [1, -2]
  const depth = isFar ? -0.1 : 0.24

  /* `along` goes from the shoulder to the tip, and `back` from the front edge to the rear one. */
  const toPoint = (along: number, back: number): Point => {
    const armPart = Math.min(along / 0.4, 1)
    const handPart = Math.max((along - 0.4) / 0.6, 0)
    const lift = armLength * armPart * Math.sin(arm) + handLength * handPart * Math.sin(hand)
    const reach = armLength * armPart * Math.cos(arm) + handLength * handPart * Math.cos(hand)
    const sweep = 3 * armPart - mix(8, 15, bend) * handPart ** 1.6
    const chord = mix(15, 12.5, Math.min(along / 0.6, 1))

    return [startX + sweep - chord * back, startY - lift + reach * depth]
  }

  const wing = toPath([
    toPoint(0, 0),
    toPoint(0.2, -0.03),
    toPoint(0.4, -0.02),
    toPoint(0.6, 0),
    toPoint(0.6, 0.98),
    toPoint(0.4, 1.04),
    toPoint(0.2, 1),
    toPoint(0, 0.9),
  ])
  feathers.forEach(({ at, length, spread }) => {
    wing.addPath(
      toPath([
        toPoint(0.5, at),
        toPoint(mix(0.6, length, 0.6), mix(at, spread, 0.6) - 0.03),
        toPoint(length, spread + 0.03),
        toPoint(length, spread + 0.14),
        toPoint(mix(0.6, length, 0.6), mix(at, spread, 0.6) + 0.22),
        toPoint(0.5, at + 0.2),
      ]),
    )
  })

  if (Math.sin(hand) < -0.6 && !isFar) {
    /* Only away from the shoulder, where the two join. */
    context.save()
    context.beginPath()
    context.rect(-stage.width, startY + 2.5, stage.width * 2, stage.height)
    context.clip()
    fillApart(context, wing, 2.2)
    context.restore()
  }

  context.fill(wing)
}

const drawHead = (context: CanvasRenderingContext2D, isBeakOpen: boolean): void => {
  context.beginPath()
  context.arc(-0.4, 0, 6.8, 0, Math.PI * 2)
  context.fill()

  /* The beak, a heavy wedge in two halves. */
  context.beginPath()
  context.moveTo(1.5, -5.8)
  context.quadraticCurveTo(11.5, -5, 17.4, 1.2)
  context.lineTo(17, 2.4)
  context.lineTo(3, 2.4)
  context.fill()
  context.save()
  context.translate(4, 2)
  context.rotate((isBeakOpen ? 27 : 0) * degree)
  context.fill(
    toPath([
      [-3, -1.5],
      [12.6, 0],
      [11.4, 1.6],
      [-1, 3.6],
    ]),
  )
  context.restore()
}

/** Draws the crow over what is in the canvas. Its far wing goes apart, since it's fainter. */
const drawCrow = (context: CanvasRenderingContext2D, pose: CrowPose, dot: number): void => {
  const turn = -pose.lean * degree
  const place = ([x, y]: Point): Point => [
    pose.x + x * Math.cos(turn) - y * Math.sin(turn),
    pose.y + x * Math.sin(turn) + y * Math.cos(turn),
  ]

  /* Legs first, so the body covers where they start. */
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.lineWidth = Math.max(1.3, dot * 0.86)
  const isDetailed = dot < 2
  ;[-5, 1.5].forEach((hip) => {
    const [hipX, hipY] = place([hip, 6])
    const [footX, footY]: Point =
      pose.legs === 'trailing'
        ? place([hip - 6, 11.5])
        : pose.legs === 'reaching'
          ? [hipX + 6, hipY + 10]
          : [hipX + 1.5, pose.ground - dot / 2]
    context.beginPath()
    context.moveTo(hipX, hipY)

    if (pose.legs === 'standing' && isDetailed) {
      context.lineTo((hipX + footX) / 2 - 1.5, (hipY + footY) / 2)
    }

    context.lineTo(footX, footY)

    if (pose.legs === 'trailing') {
      context.lineTo(footX - 3.5, footY)
    } else if (pose.legs === 'reaching') {
      context.lineTo(footX + 3, footY - 2.5)
      context.moveTo(footX, footY)
      context.lineTo(footX + 3, footY + 1.5)
    } else {
      context.moveTo(footX - (isDetailed ? 2 : 0), footY)
      context.lineTo(footX + 3, footY)
    }

    context.stroke()
  })

  const inBody = (draw: () => void): void => {
    context.save()
    context.translate(pose.x, pose.y)
    context.rotate(turn)
    draw()
    context.restore()
  }
  inBody(() => drawTorso(context, pose.legs === 'standing' ? 1 : 0))

  /* The head keeps looking ahead while the body leans. */
  const [headX, headY] = toHead(pose)
  const [neckX, neckY] = place([5, -1])
  context.lineWidth = 12
  context.beginPath()
  context.moveTo(neckX, neckY)
  context.lineTo(headX - 1, headY + 0.5)
  context.stroke()
  context.save()
  context.translate(headX, headY)
  context.rotate(turn * 0.12)
  drawHead(context, pose.isBeakOpen)
  context.restore()

  inBody(() => (pose.fold >= 1 ? drawClosedWing(context, dot) : drawOpenWing(context, pose, false)))
}

/** Where the middle of the head is, which is also where the eye goes. */
const toHead = ({ x, y, lean }: CrowPose): Point => {
  const turn = -lean * 0.55 * degree

  return [
    x + 12.6 * Math.cos(turn) + 8.2 * Math.sin(turn),
    y + 12.6 * Math.sin(turn) - 8.2 * Math.cos(turn),
  ]
}

type CrowDots = {
  columns: number
  rows: number
  /** For each dot, 0 for off, 1 for the crow and something between for the wing behind it. */
  read: (pose: CrowPose) => Float32Array
}

/** Prepares a crow that is read as dots of this size. */
export const createCrow = (dot: number): CrowDots | undefined => {
  const detail = 4
  const columns = Math.ceil(stage.width / dot)
  const rows = Math.ceil(stage.height / dot)
  const canvas = document.createElement('canvas')
  canvas.width = columns * detail
  canvas.height = rows * detail
  const context = canvas.getContext('2d', { willReadFrequently: true })

  if (!context) {
    return undefined
  }

  const capture = (draw: () => void): Uint8ClampedArray => {
    context.setTransform(detail / dot, 0, 0, detail / dot, 0, 0)
    context.clearRect(0, 0, stage.width + dot, stage.height + dot)
    draw()

    return context.getImageData(0, 0, canvas.width, canvas.height).data
  }

  /* A dot is on when the drawing covers about half of its place. */
  const isCovered = (pixels: Uint8ClampedArray, x: number, y: number): boolean => {
    let covered = 0

    for (let row = 0; row < detail; row += 1) {
      for (let column = 0; column < detail; column += 1) {
        const index = ((y * detail + row) * canvas.width + x * detail + column) * 4 + 3
        covered += (pixels[index] ?? 0) / 255
      }
    }

    return covered / (detail * detail) > 0.46
  }

  /* The big round eye is placed dot by dot, so it stays round with few of them. */
  const drawEye = (dots: Float32Array, pose: CrowPose): void => {
    const [headX, headY] = toHead(pose)
    const [centerX, centerY] = [Math.floor(headX / dot), Math.floor((headY - 0.4) / dot)]
    const ring = dot > 2 ? 0 : 1

    for (let y = -ring; y <= ring; y += 1) {
      for (let x = -ring; x <= ring; x += 1) {
        const isPupil = ring > 0 && x === 0 && y === 0
        const isLid = pose.isBlinking && (ring === 0 || y !== 0)
        dots[(centerY + y) * columns + centerX + x] = isPupil || isLid ? 1 : 0
      }
    }
  }

  return {
    columns,
    rows,
    read: (pose) => {
      const near = capture(() => drawCrow(context, pose, dot))
      const far =
        pose.fold < 0.5
          ? capture(() => {
              context.translate(pose.x, pose.y)
              context.rotate(-pose.lean * degree)
              drawOpenWing(context, pose, true)
            })
          : undefined
      const dots = new Float32Array(columns * rows)

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          dots[y * columns + x] = isCovered(near, x, y) ? 1 : far && isCovered(far, x, y) ? 0.58 : 0
        }
      }

      drawEye(dots, pose)

      return dots
    },
  }
}
