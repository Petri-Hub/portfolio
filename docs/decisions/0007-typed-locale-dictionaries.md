# 0007. Interface text lives in typed per-locale dictionaries

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

Every visible string exists in two languages (ADR 0002). PLOG tried passing strings from pages, then moved to typed dictionaries (PLOG ADRs 0004 and 0008).

## Decision

- `src/types/i18n.types.ts` defines `Strings`, the shape every dictionary has.
- `src/i18n/pt-br.ts` and `src/i18n/en-us.ts` each export one `Strings` object, and `getStrings(language)` in `src/i18n/strings.ts` returns the right one.
- Layouts resolve the language with `toLanguage(Astro.currentLocale)` and read their text from `getStrings`. Pages pass no text.

## Consequences

- A string missing from one locale fails `astro check`, so the build catches a half-translated change.
- Text that isn't interface copy, such as project write-ups, may later live in content collections; that is a separate decision.
