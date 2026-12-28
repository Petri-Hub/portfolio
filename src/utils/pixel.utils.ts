/** The outline of the squares that pass the test, for an SVG path. They overlap a little, or a line shows between them. */
export const toSquares = (rows: readonly string[], isDrawn: (mark: string) => boolean): string =>
  rows
    .flatMap((row, y) =>
      [...row].map((mark, x) => (isDrawn(mark) ? `M${x} ${y}h1.02v1.02h-1.02z` : '')),
    )
    .join('')
