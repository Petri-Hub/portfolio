# 0022. Field Manual tokens and Astro-hosted Departure Mono and IBM Plex Sans

- **Status:** Accepted
- **Date:** 2026-12-28
- **Supersedes:** [0013](0013-self-hosted-fonts.md)
- **Amends:** [0009](0009-tokens-layers-and-scoped-styles.md), [0012](0012-theme-toggle-and-accent-tokens.md)

## Context

During the Wave 8 redesign, a temporary Settings panel let Petri compare palettes, accents, corner radii, cable sounds and font pairs directly in the browser. He settled on one look (**Field Manual**): warm paper and dark charcoal surfaces, square corners everywhere, a single burnt orange accent, and two fonts: Departure Mono for titles, labels and numbers, and IBM Plex Sans for reading prose. The Settings panel and alternate options were deleted before launch so the site ships one look in light and dark modes.

At the same time, Astro 7 provides a built-in `fonts` configuration (`fontProviders` in `astro.config.ts` and `<Font />` from `astro:assets`) that downloads and self-hosts font files at build time without manual `@fontsource` imports or raw font files in `public/`.

## Decision

- Define the Field Manual palette in `src/styles/tokens.css` as `--docs-*` role tokens using `light-dark()` and `color-mix()`: warm light surfaces (`#f3f0e8`, `#fbf9f4`, `#ebe6da`) and dark surfaces (`#141311`, `#1b1916`, `#23201c`), burnt orange `--docs-accent` (`#b03d0a` light, `#e87a42` dark), hardware highlight `--docs-signal` (`#ff5a1f`), dark readout tokens (`--docs-glass*`), and all `--docs-radius*` properties set to `0`.
- Keep the manual day/night toggle (`data-theme="light"` or `data-theme="dark"` persisted in `localStorage` and applied before first paint, ADR 0012) wired to both the top bar button and the right-edge hardware crown.
- Remap the `--color-*` tokens used by `CommandPalette` and `ToastRegion` inside `.docs-shell` onto `--docs-*` so shared overlays match Field Manual without duplicating their stylesheets.
- Configure two self-hosted font families through Astro 7's `fonts` option in `astro.config.ts` and preload them with `<Font />` in `BaseLayout.astro`:
  - **IBM Plex Sans** (`--font-text`, weights `400, 600, 700`, `latin` subset, via `fontProviders.google()`).
  - **Departure Mono** (`--font-mono`, aliased to `--font-display` and `--docs-font-display`, weight `400`, `latin` subset, via `fontProviders.fontsource()`).
- Delete the earlier Geologica, Golos Text and JetBrains Mono font setup and the temporary design Settings panel.

## Alternatives considered

- **Shipping the Settings panel in production:** adds unused CSS tokens, interactive complexity and multiple contrast combinations to maintain for no benefit to visitors.
- **Keeping Paper, Carbon and Ipê yellow:** the brighter yellow accent struggled for text contrast on light paper and carried the visual identity of the dropped desktop shell.
- **Self-hosting WOFF2 files manually:** duplicates work Astro 7's built-in `fonts` API already handles, including preloading and fallback stacks.

## Consequences

- Zero third-party font requests occur at runtime, and loading four font faces across two families keeps Lighthouse performance at 100.
- `DocsLayout` persists `@font-face` `<style>` elements across `astro:before-swap` so client navigations do not reload the same fonts.
- Base `--color-*` tokens stay in `src/styles/tokens.css` for `base.css`, `prose.css` and standalone `500` error pages.
