# 0019. Dither decoration drawn on the main thread

- **Status:** Superseded by [0020](0020-documentation-site-on-a-device.md)
- **Date:** 2026-12-14

## Context

`docs/design.md` asks for an ordered-dither texture behind the top-right corner of window heroes and two breathing blobs behind each AI agent. It moves slowly, so it needs a small canvas script. The Topography wallpaper already draws in a Web Worker on an `OffscreenCanvas` (ADR 0012), because it covers the whole screen at 30 fps.

## Decision

- **The dither is a `Dither` component with one canvas and a script,** hosted by a hero band, a window head or an agent card. Hosts give it `position: relative` and `isolation: isolate`, and the canvas sits at `z-index: -1` behind their content.
- **It is drawn on the main thread.** The canvas is at most 8 by 4.5 `rem`, drawn at 2px per pixel, so a frame is a few thousand pixels at 10 fps. A worker would cost a second bundle and message plumbing for work that takes well under a millisecond.
- **The Bayer pattern and the two moving fields are pure functions in `dither.utils.ts`,** next to `topography.utils.ts`, so the drawing code has no DOM in it.
- **It only runs when it can be seen.** An `IntersectionObserver` limits the loop to visible canvases, it stops while the tab is hidden, and under `prefers-reduced-motion: reduce` it paints one static frame.
- **The ink is read from CSS.** The canvas takes its `color` (`--color-text`, or the agent's `--tint` for blobs) and re-reads it when the theme changes, so no color lives in the script.

## Consequences

- Every Activity tab renders its own canvas, and the hidden ones never draw because they are not visible.
- Blog has no dither, because its heading sits in a narrow column and the dots would run under the text.
- A new host only needs the two positioning lines and a `<Dither />`.
