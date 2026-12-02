# 0008. Imports use the `@/` alias

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Relative imports such as `../../utils/locale.utils` break when a file moves and make it hard to see where an import comes from. PLOG settled on an alias (PLOG ADR 0011).

## Decision

`tsconfig.json` maps `@/*` to `./src/*`, and files under `src/` import each other through it. `./` stays allowed for a file in the same folder, such as a layout importing `BaseLayout.astro`. `astro.config.ts` imports from `./src/...` relatively, since it sits outside `src/`.

## Consequences

- Moving a file only changes the imports of that file.
- The alias works in `astro.config.ts`'s imports too, as `sitemap.utils.ts` shows when it imports `@/utils/locale.utils`.
