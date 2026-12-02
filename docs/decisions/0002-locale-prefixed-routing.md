# 0002. Every route exists in Portuguese and English

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The portfolio speaks to recruiters abroad and to Brazilian readers, and PLOG already serves both languages. Shipping English first and adding Portuguese later was considered and declined: Petri chose both languages from day one.

## Decision

Use Astro's i18n routing as PLOG does (PLOG ADR 0002): locales `pt-br` and `en-us`, both prefixed, `pt-br` as the default.

- `/` answers with a 302 to `/pt-br/`, configured as an Astro redirect, which the Vercel adapter turns into a real HTTP redirect.
- Every page exists under `src/pages/pt-br/` and `src/pages/en-us/`, and the two files differ only in their locale folder.
- `defaultLanguage` in `locale.utils.ts` names the default once; the `x-default` alternate in the head and in the sitemap points at it.
- The sitemap leaves out `/`, which is only a redirect, and lists `hreflang` alternates for each page.

## Consequences

- Every visible change touches both languages, or it is unfinished.
- Adding a third language means a new folder of pages, a dictionary and an entry in `locale.utils.ts`, `astro.config.ts` and the sitemap options.
