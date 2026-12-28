# 0009. Global tokens in a cascade layer, styles scoped to components

- **Status:** Accepted, amended by [0017](0017-project-readmes-rendered-at-build-time.md), [0020](0020-documentation-site-on-a-device.md) and [0022](0022-field-manual-tokens-and-fonts.md)
- **Date:** 2026-12-02

## Context

The visual design is parked until Petri gives a direction (`docs/brief.md`), but the site already needs CSS. PLOG's approach (PLOG ADR 0017) keeps global CSS small and lets Astro scope the rest, with no Tailwind or CSS-in-JS.

## Decision

- `src/styles/` holds the only global CSS, imported once by `BaseLayout`:
  - `tokens.css` holds custom properties only. Colors are role-named and defined once with `light-dark()`, following the system's color scheme.
  - `base.css` holds the reset, element defaults, the focus outline and the reduced-motion switch, inside `@layer base`.
- Components, layouts and pages style themselves in their scoped `<style>`, outside the layer, so they win over `base` without stronger selectors.
- The current tokens are neutral placeholders: black, white, grey and a focus blue, with a system font stack. The design wave replaces them.

## Consequences

- `light-dark()` sets the browser floor at Chrome 123, Firefox 120 and Safari 17.5, as in PLOG.
- There is no theme toggle yet; the site follows the system setting.
- `.claude/rules/concerns/styling.md` holds the conventions.
