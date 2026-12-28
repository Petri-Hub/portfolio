const holeCell = 10
export const holesMs = 260

/**
 * Cuts round holes in what is drawn, from small ones at 0 to nothing left at 1. One hole is drawn
 * and then repeated, since thousands of them are too slow to draw in every frame.
 */
export const cutHoles = (
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
): void => {
  const ratio = window.devicePixelRatio
  const tile = document.createElement('canvas')
  tile.width = Math.round(holeCell * ratio)
  tile.height = tile.width
  const hole = tile.getContext('2d')

  if (!hole) {
    return
  }

  hole.arc(tile.width / 2, tile.width / 2, tile.width * (0.2 + 0.54 * progress), 0, Math.PI * 2)
  hole.fill()
  const holes = context.createPattern(tile, 'repeat')

  if (holes) {
    context.save()
    context.setTransform(1, 0, 0, 1, 0, 0)
    context.globalCompositeOperation = 'destination-out'
    context.fillStyle = holes
    context.fillRect(0, 0, width * ratio, height * ratio)
    context.restore()
  }
}
