# 0012. Manual theme toggle with single-accent tokens

- **Status:** Accepted, amended by [0022](0022-field-manual-tokens-and-fonts.md)
- **Date:** 2026-12-09

## Context

ADR 0009 established role-named tokens in `src/styles/tokens.css` using `light-dark()` with `color-scheme: light dark`, following the visitor's OS setting with no manual toggle. The v4 desktop design (`docs/design.md`) ships a Day/Night button in the top menu bar so visitors can switch between **Paper** (light) and **Carbon** (dark) at will, and Petri wants core visual choices (especially the accent color and corner radius) to stay trivial to tune in code without shipping a runtime Design panel.

## Decision

- Keep `light-dark(<light>, <dark>)` tokens in `src/styles/tokens.css` as the single source of truth for Paper and Carbon.
- Support a manual Day/Night toggle in the top bar:
  - Default to `auto` (`color-scheme: light dark`, following the OS preference).
  - When toggled, write `data-theme="light"` or `data-theme="dark"` on `<html>` (which sets `color-scheme: light` or `color-scheme: dark`, making every `light-dark()` token flip automatically) and store the choice in `localStorage`.
  - Apply the stored preference before first paint and re-apply it on `astro:after-swap` so there is no light/dark flash on load or navigation.
- Express the accent color through one token (`--color-accent`, defaulting to Ipê `#f2b705`, paired with `--color-on-accent`) and derive link ink, folder tints, timeline borders, focus outlines and glow tints with `color-mix()`.
- Keep corner geometry behind `--radius-scale` (defaulting to `0`) and Lucide icon stroke width behind `--icon-stroke` (defaulting to `1`).

## Consequences

- Switching between Paper and Carbon needs no duplicated dark-mode override block per component; setting `color-scheme` on `:root[data-theme=...]` resolves every `light-dark()` value natively.
- Changing the site's accent color or corner radius later is a single edit in `src/styles/tokens.css`.
- Because a small pre-paint script reads `localStorage` in `<head>` to prevent a theme flash, it is the second narrowly scoped inline script alongside `PostHog.astro` and must stay minimal and lint-clean.
