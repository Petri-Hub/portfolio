type Cell = { x: number; y: number }

const columns = 30
const rows = 16
const cellSize = 14
const stepMs = 110

const turns: Readonly<Record<string, Cell>> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  w: { x: 0, y: -1 },
  s: { x: 0, y: 1 },
  a: { x: -1, y: 0 },
  d: { x: 1, y: 0 },
}

const isSame = (a: Cell, b: Cell): boolean => a.x === b.x && a.y === b.y

/** Plays a game of snake on the canvas, and tells how many squares were eaten when it ends. */
export const playSnake = (canvas: HTMLCanvasElement): Promise<number> => {
  const context = canvas.getContext('2d')
  const { color, outlineColor } = getComputedStyle(canvas)
  let snake: Cell[] = [8, 7, 6, 5].map((x) => ({ x, y: 8 }))
  let heading: Cell = { x: 1, y: 0 }
  let next: readonly Cell[] = []
  let touch: Cell | undefined
  const controller = new AbortController()
  const { signal } = controller
  const eatenAtStart = snake.length

  canvas.width = columns * cellSize
  canvas.height = rows * cellSize

  const placeFood = (): Cell => {
    const free = Array.from({ length: columns * rows }, (_, index) => ({
      x: index % columns,
      y: Math.floor(index / columns),
    })).filter((cell) => !snake.some((part) => isSame(part, cell)))

    return free[Math.floor(Math.random() * free.length)] ?? { x: 0, y: 0 }
  }

  let food = placeFood()

  const turn = (asked: Cell): void => {
    const last = next.at(-1) ?? heading

    /* It can't turn back over itself. */
    if (asked.x !== -last.x || asked.y !== -last.y) {
      next = [...next, asked].slice(-2)
    }
  }

  const draw = (): void => {
    if (!context) {
      return
    }

    context.clearRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = color
    snake.forEach(({ x, y }) =>
      context.fillRect(x * cellSize + 1, y * cellSize + 1, cellSize - 2, cellSize - 2),
    )
    context.fillStyle = outlineColor
    context.fillRect(food.x * cellSize + 1, food.y * cellSize + 1, cellSize - 2, cellSize - 2)
  }

  return new Promise((resolve) => {
    const end = (): void => {
      window.clearInterval(timer)
      controller.abort()
      resolve(snake.length - eatenAtStart)
    }

    const step = (): void => {
      heading = next[0] ?? heading
      next = next.slice(1)
      const [head] = snake

      if (!head || !canvas.isConnected) {
        end()
        return
      }

      const ahead = { x: head.x + heading.x, y: head.y + heading.y }
      const isOutside = ahead.x < 0 || ahead.y < 0 || ahead.x >= columns || ahead.y >= rows

      if (isOutside || snake.some((part) => isSame(part, ahead))) {
        end()
        return
      }

      const hasEaten = isSame(ahead, food)
      snake = [ahead, ...(hasEaten ? snake : snake.slice(0, -1))]

      if (hasEaten) {
        food = placeFood()
      }

      draw()
    }

    const timer = window.setInterval(step, stepMs)

    window.addEventListener(
      'keydown',
      (event) => {
        const asked = turns[event.key]

        if (asked) {
          event.preventDefault()
          turn(asked)
        } else if (event.key === 'Escape' || event.key === 'q') {
          event.preventDefault()
          end()
        }
      },
      { signal, capture: true },
    )
    canvas.addEventListener(
      'pointerdown',
      ({ clientX, clientY }) => {
        touch = { x: clientX, y: clientY }
      },
      { signal },
    )
    window.addEventListener(
      'pointerup',
      ({ clientX, clientY }) => {
        if (touch) {
          const x = clientX - touch.x
          const y = clientY - touch.y
          turn(
            Math.abs(x) > Math.abs(y) ? { x: Math.sign(x), y: 0 } : { x: 0, y: Math.sign(y) || 1 },
          )
          touch = undefined
        }
      },
      { signal },
    )
    draw()
  })
}
