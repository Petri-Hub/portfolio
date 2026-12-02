# 0006. ESLint and EditorConfig on top of PLOG's tooling

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

PLOG checks code with Prettier and `astro check` only. Its code-quality rules (no `as` casts, no `console`, no default exports) live in prose that a reviewer has to remember. Petri chose to add a linter and an EditorConfig here, and to back-port them to PLOG later.

## Decision

- `eslint.config.js` (flat config, ESLint 10) combines `@eslint/js` recommended, `typescript-eslint` strict, `eslint-plugin-astro` recommended and its strict jsx-a11y rules, then `eslint-config-prettier` last so ESLint never argues with Prettier.
- Project rules: no `console`; `as` assertions banned; `type` over `interface`; type-only imports; no default exports in `src/**/*.ts`.
- jsx-a11y comes from `eslint-plugin-jsx-a11y-x`, pinned to 0.2.0, because the original plugin doesn't support ESLint 10.
- `.editorconfig` sets UTF-8, LF, two-space indentation and a final newline.
- `pnpm lint` runs in the pre-merge gate (ADR 0005). The pre-commit hook still only formats, as in PLOG.

## Consequences

- Rules that were prose in PLOG now fail the build here.
- The one exception is PostHog's loader stub (ADR 0004). Any other exception or `eslint-disable` comment needs Petri's agreement.
- When back-ported, PLOG gets the same config plus its Preact files.
