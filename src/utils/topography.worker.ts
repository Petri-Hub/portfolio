import { drawTopography, type TopographyPalette } from './topography.utils'

type WorkerMessage =
  | {
      type: 'init'
      canvas: OffscreenCanvas
      width: number
      height: number
      palette: TopographyPalette
      isRunning: boolean
    }
  | { type: 'resize'; width: number; height: number }
  | { type: 'palette'; palette: TopographyPalette }
  | { type: 'run'; isRunning: boolean }

const TARGET_FPS = 24
const FRAME_INTERVAL_MS = 1000 / TARGET_FPS
const INITIAL_TIME_SECONDS = 90

let context: OffscreenCanvasRenderingContext2D | null = null
let palette: TopographyPalette = {
  background: '#0b0c0f',
  inkRgb: '235, 235, 242',
  accent: '#f2b705',
}
let isRunning = false
let lastFrameTime = 0

const scheduleFrame = (callback: (timeMs: number) => void): void => {
  if (typeof self.requestAnimationFrame === 'function') {
    self.requestAnimationFrame(callback)
  } else {
    self.setTimeout(() => callback(performance.now()), FRAME_INTERVAL_MS)
  }
}

const paint = (timeMs: number): void => {
  if (!context) {
    return
  }

  drawTopography(
    context,
    context.canvas.width,
    context.canvas.height,
    INITIAL_TIME_SECONDS + timeMs / 1000,
    palette,
  )
}

const tick = (nowMs: number): void => {
  if (!isRunning) {
    return
  }

  scheduleFrame(tick)

  if (nowMs - lastFrameTime < FRAME_INTERVAL_MS) {
    return
  }

  lastFrameTime = nowMs
  paint(nowMs)
}

self.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
  const message = event.data

  if (message.type === 'init') {
    context = message.canvas.getContext('2d', { alpha: false })
    palette = message.palette

    if (context) {
      context.canvas.width = message.width
      context.canvas.height = message.height
      paint(0)
    }

    const wasRunning = isRunning
    isRunning = message.isRunning

    if (isRunning && !wasRunning) {
      scheduleFrame(tick)
    }

    return
  }

  if (message.type === 'resize' && context) {
    context.canvas.width = message.width
    context.canvas.height = message.height
    paint(lastFrameTime)
    return
  }

  if (message.type === 'palette') {
    palette = message.palette
    paint(lastFrameTime)
    return
  }

  if (message.type === 'run') {
    const wasRunning = isRunning
    isRunning = message.isRunning

    if (isRunning && !wasRunning) {
      scheduleFrame(tick)
    }
  }
})
