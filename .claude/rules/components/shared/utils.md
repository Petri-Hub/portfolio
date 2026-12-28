---
paths:
  - 'src/utils/**'
---

# Utils

## Purpose

> Utils are the small pure functions that the rest of the code shares: validating a locale, looking up language details and shaping sitemap entries. They depend on nothing but each other and the shared types, so they behave the same wherever they run. That includes `astro.config.ts`, which loads `sitemap.utils.ts` before Astro builds anything. This rule covers how a util is written and grouped. It does not cover what utils may import (`architecture.md`) or the verbs their names start with (`nomenclature.md`).

## Rules

### ✅ Do

| Rule                           | Directive                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Keep them pure**             | Compute the result from the arguments alone, with no DOM, globals or `astro:*` imports (with build-time Markdown rendering in `readme.utils.ts`, ADR 0017, and parameterized `fetch` in `requestLabStatus` as narrow exceptions). Put browser-only DOM, canvas and audio helpers in `src/device/` instead (ADR 0021). A util that `astro.config.ts` loads can't reach Astro's runtime modules, and pure code behaves the same everywhere. |
| **Group by domain**            | Add a function to the `<domain>.utils.ts` it belongs to, such as language details in `locale.utils.ts` and sitemap entries in `sitemap.utils.ts`. One file per domain is where the next reader looks first.                                                                                                                                                                                                                               |
| **Reuse the locale constants** | Take the languages and the default from `languages` and `defaultLanguage` in `locale.utils.ts`, as `toSitemapItem` does with `defaultLanguage`. One list of locales means adding a language is one edit there.                                                                                                                                                                                                                            |
| **Throw on invalid input**     | Throw an `Error` that names the bad value, as `toLanguage` and `getOtherLanguage` do. A util that returns a fallback hides the mistake until a page renders wrong.                                                                                                                                                                                                                                                                        |
| **Narrow with type guards**    | Write checks as `value is Language` guards, as `isLanguage` does. Callers get a typed value without an `as` cast, which ESLint forbids.                                                                                                                                                                                                                                                                                                   |
| **Keep lookup tables private** | Keep data such as the `details` record unexported and expose it through a function such as `getLanguageDetails`. Callers can't change the table or come to depend on its shape.                                                                                                                                                                                                                                                           |
| **Import types as types**      | Use `import type` for anything used only as a type, such as `SitemapItem` from `@astrojs/sitemap`. A type import leaves no runtime dependency in a file that the config loads.                                                                                                                                                                                                                                                            |

### 🚫 Don't

| Rule                                   | Directive                                                                                                                                                                                                                                     |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No exports without outside callers** | Don't export a helper that only its own file uses, as `isLanguage` and `details` stay unexported. Every export is API the next reader has to check before changing it.                                                                        |
| **No browser or Astro globals**        | Don't read `window`, `document`, `Astro` or `import.meta.env` in a util; take the value as a parameter, or move browser-only device code to `src/device/` (ADR 0021). A util that touches them fails or answers differently outside the page. |

## Patterns

### ✅ Correct

```ts
import type { Language, LanguageDetails } from '@/types/language.types'

const details: Record<Language, LanguageDetails> = {
  'pt-br': { tag: 'pt-BR', name: 'Português', label: 'PT' },
  'en-us': { tag: 'en-US', name: 'English', label: 'EN' },
}

const isLanguage = (value: string | undefined): value is Language => {
  return value !== undefined && Object.hasOwn(details, value)
}

export const toLanguage = (locale: string | undefined): Language => {
  if (!isLanguage(locale)) {
    throw new Error(`Locale "${locale}" is not a supported language`)
  }

  return locale
}
```

### 🚫 Wrong

```ts
export const details = {
  'pt-br': { tag: 'pt-BR', name: 'Português', label: 'PT' },
  'en-us': { tag: 'en-US', name: 'English', label: 'EN' },
}

export const getLanguage = (): Language => {
  const locale = window.location.pathname.split('/')[1]

  return (locale as Language) ?? 'pt-br'
}
```

> Reading `window` makes the util crash at build time and gives a different answer in the browser, and `Language` isn't even imported. The `as` cast accepts any path segment as a language, so the `?? 'pt-br'` fallback never runs and an unknown locale passes through silently. The exported, untyped `details` lets any file change the table, and the compiler no longer checks that it covers every language.
