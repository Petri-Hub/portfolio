# 0013. Self-hosted fonts for Geologica, Golos Text and JetBrains Mono

- **Status:** Superseded by [0022](0022-field-manual-tokens-and-fonts.md)
- **Date:** 2026-12-09

## Context

The v4 desktop design (`docs/design.md`) uses three font families: **Geologica** (display), **Golos Text** (body text) and **JetBrains Mono** (monospace). Loading them from Google Fonts at runtime adds third-party DNS/TLS round-trips, violates `.claude/rules/concerns/seo-accessibility.md` ("No render-blocking additions"), and risks Lighthouse performance regressions (ADR 0005).

## Decision

- Self-host only the three settled families (`Geologica`, `Golos Text`, `JetBrains Mono`) and only the weights actually used (`latin` and `latin-ext` subsets for Portuguese and English), either through Astro's built-in Fonts support (verified against Astro 7 docs during Wave 3) or `@fontsource` / local WOFF2 files served from the same origin.
- Do not load Google Fonts stylesheets at runtime and do not ship a runtime font picker.
- Use `font-display: swap` with metric-compatible fallback stacks so text renders immediately without blocking first paint.

## Consequences

- Zero third-party font requests and predictable caching under Vercel's immutable asset headers, keeping Lighthouse performance at 100.
- Portuguese diacritics (`á`, `ã`, `ç`, `ê`, `ó`) are guaranteed covered by including `latin-ext` subsets.
- Changing a font family later means updating one font configuration and the `--font-*` token in `src/styles/tokens.css`.
