# 0021. Browser-only device behavior in src/device/

- **Status:** Accepted
- **Date:** 2026-12-28
- **Amends:** [0014](0014-typed-content-and-feature-components.md), [0018](0018-command-palette-and-terminal-over-rendered-markup.md)

## Context

The hardware device adds interactive browser behavior that needs more structure than short inline `<script>` blocks: Verlet rope physics for unplugging cables (`cable.ts`), sample-by-sample synthesized plug sounds (`plug-sound.ts`, `cable-sounds.ts`), canvas rendering for the desk topography reveal (`reveal.ts`), the first-visit crow landing (`crow.ts`, `landing.ts`, `turn.ts`), the terminal Snake game (`snake.ts`), live SVG dot-matrix updates (`dots.ts`), dual-mode scroll detection (`scroll.ts`), and a custom `<ClientRouter />` swap (`swap.ts`) that keeps `Desk` and `Exterior` mounted without re-styling the departing page.

`src/utils/` cannot hold these files. Its rule requires pure functions with no DOM, browser globals or `astro:*` imports because `astro.config.ts` imports `src/utils/sitemap.utils.ts` and `src/utils/locale.utils.ts` before Astro boots. Leaving all of this code inside `.astro` `<script>` tags would bloat components and duplicate shared helpers such as `scroll.ts` (used by `DocsLayout`, `Knob` and `ReturnKeys`) and `dots.ts` (used by `NowScreen` and `Wave`).

## Decision

- Create `src/device/` for browser-only TypeScript modules (`<name>.ts`) imported only from client `<script>` blocks in layouts and components.
- Allow `src/device/` modules to use DOM, Canvas 2D, `requestAnimationFrame`, Web Audio buffers and `astro:transitions/client`, and to import from `src/device/`, `src/data/`, `src/utils/` and `src/types/`.
- Keep pure math and grid helpers (`topography.utils.ts`, `dots.utils.ts`) in `src/utils/`, called by `src/device/` rather than mixing pure and DOM code.
- Use `swapPage` (`src/device/swap.ts`) on `astro:before-swap` when moving between `DocsLayout` pages so `transition:persist` preserves `Desk` and `Exterior`, `.glass` plays the dot-cover page turn (`Glass.astro`), font `<style>` tags survive swaps, and per-route scroll positions restore on back navigation.
- Gate all motion in `src/device/` and its callers on `prefers-reduced-motion: reduce`, and keep synthesized audio silent until the first user interaction.

## Alternatives considered

- **Placing browser modules in `src/utils/`:** weakens the purity boundary that protects `astro.config.ts` and makes it unclear which helpers are safe to call at build time.
- **Keeping everything inside component `<script>` blocks:** leads to long component files and duplicates scroll, dot-matrix and audio code across components.
- **Introducing a UI framework:** unnecessary for imperative canvas, physics and audio loops, and adds runtime weight that threatens Lighthouse 100.

## Consequences

- `src/utils/` remains pure and safe for build-time and config imports, while `src/device/` clearly signals client-only code.
- `src/device/dots.ts` creates SVG `<circle>` nodes dynamically to update live dot displays without replacing the whole element, a narrow exception to the no-DOM-building rule alongside Mermaid (ADR 0017) and template cloning (ADR 0018).
- `.claude/rules/foundation/architecture.md`, `nomenclature.md` and `astro-component.md` cover `src/device/`.
