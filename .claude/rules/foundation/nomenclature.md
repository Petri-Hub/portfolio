# Nomenclature

## Purpose

> Names are the index of a small codebase: a file's suffix says what it is before anyone opens it, and a function's prefix says what kind of value it returns before anyone reads the body. The path-scoped rules in `.claude/rules/` also find files by where they live and what they are called, so a file named off-pattern can silently miss the rule written for it. This rule covers file and folder names, exports, function and type names, CSS classes and custom properties, and locale codes. It does not cover where files go (`architecture.md`) or how code inside them is written (`code-quality.md`).

## Rules

### ✅ Do

| Rule                                                | Directive                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Name files by their kind**                        | Use the patterns in the Reference table, such as `locale.utils.ts`, `language.types.ts` and `HomeLayout.astro`. Path-scoped rules match on these names, so the right rule loads only when the name follows the pattern.                                                                                       |
| **Use a singular domain**                           | Name the domain in the singular: `locale.utils.ts`, not `locales.utils.ts`. One form means the name of the next file is predictable instead of a guess.                                                                                                                                                       |
| **Export by name**                                  | Export functions, constants and types by name, and name a component file after what it is: `PostHog.astro` is imported as `PostHog`. Every import then uses the same name, which keeps search and refactoring reliable.                                                                                       |
| **Name components in PascalCase**                   | Write every `.astro` component in PascalCase, brand names included: `PostHog.astro`, not `posthog.astro` (PLOG's own file is off-pattern, and this repository does not copy that). The pattern is how the next reader recognizes a component.                                                                 |
| **Start functions with a verb from the vocabulary** | Begin function names with `get`, `is`, `to`, `create`, `normalize` or `handle` as the Reference describes. The prefix tells the reader whether the result is a query, a boolean or a conversion without opening the body.                                                                                     |
| **Declare types one way**                           | Declare types with `type` in PascalCase, and name a component's props type `Props`. Astro reads `Props` to type `Astro.props`, and ESLint rejects `interface`.                                                                                                                                                |
| **Name classes for their file**                     | Write class names in kebab-case in scoped `<style>` blocks, such as `section-head`. Kebab-case is CSS's own convention.                                                                                                                                                                                       |
| **Name tokens by group and role**                   | Name custom properties `--<group>-<name>`, such as `--docs-muted`, `--docs-accent`, `--font-text` and `--width-content`, where the name says what the value does and not what it looks like. A role survives a change of palette; a hue name does not.                                                        |
| **Write lowercase locale codes**                    | Use `pt-br` and `en-us` in folders, URLs, dictionary keys, code and the `Language` type, and write `pt-BR` and `en-US` only as the BCP 47 tags that `getLanguageDetails` returns for `lang`, `hreflang` and the sitemap. URLs and keys are compared as plain strings, so one casing avoids lookups that miss. |
| **Name identifiers in English**                     | Write files, folders, functions and variables in English. The code has one language, and only what the reader sees is translated, through the dictionaries in `src/i18n/`.                                                                                                                                    |

### 🚫 Don't

| Rule                                 | Directive                                                                                                                                                                                                                   |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No misspelled suffixes**           | Don't let a suffix drift (`locale.utilts.ts` instead of `locale.utils.ts`); fix the name when you touch the file. A glob such as `src/utils/**` still matches it, but the pattern is how the next reader finds a file kind. |
| **No default exports in TypeScript** | Don't use `export default` in `src/**/*.ts`; use a named export. ESLint enforces this with `no-restricted-syntax`, and default exports are reserved for config files such as `astro.config.ts` and `eslint.config.js`.      |
| **No Portuguese identifiers**        | Don't name files, folders, functions or variables in Portuguese. Keep identifiers in English and put the Portuguese in `src/i18n/pt-br.ts`.                                                                                 |

## Reference

### Files and folders

| Kind              | Pattern                                                    | Example                                                    |
| ----------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| Device module     | `<name>.ts` in `src/device/`                               | `cable.ts`, `swap.ts`, `plug-sound.ts`                     |
| Data              | `<domain>.data.ts`                                         | `profile.data.ts`, `experience.data.ts`                    |
| Utils             | `<domain>.utils.ts`                                        | `locale.utils.ts`, `sitemap.utils.ts`                      |
| Service           | `<domain>.service.ts`                                      | `gatus.service.ts`                                         |
| Types             | `<domain>.types.ts`                                        | `language.types.ts`, `i18n.types.ts`                       |
| Astro component   | `PascalCase.astro`                                         | `PostHog.astro`, `PixelIcon.astro`                         |
| Layout            | `PascalCase` ending in `Layout.astro`                      | `BaseLayout.astro`, `DocsLayout.astro`, `HomeLayout.astro` |
| Dictionary        | `<locale>.ts` in `src/i18n/`, exporting the camelCase name | `pt-br.ts` exports `ptBr`, `en-us.ts` exports `enUs`       |
| Dictionary lookup | `strings.ts` in `src/i18n/`                                | `strings.ts`                                               |
| Global stylesheet | `<name>.css` in `src/styles/`                              | `tokens.css`, `base.css`, `docs.css`, `prose.css`          |
| Page              | lowercase route segment; dynamic parameters in brackets    | `index.astro`, `404.astro`, `[repo].astro`                 |
| ADR               | `NNNN-<kebab-title>.md` in `docs/decisions/`               | `0008-path-alias.md`                                       |
| Terraform file    | lowercase `.tf` in `infra/`                                | `main.tf`, `providers.tf`                                  |

### Function prefixes

| Prefix      | Returns                                                     | Example                                                |
| ----------- | ----------------------------------------------------------- | ------------------------------------------------------ |
| `get`       | Data that is looked up, either queried or read from a table | `getStrings`, `getLanguageDetails`, `getOtherLanguage` |
| `is`        | A boolean                                                   | `isSitemapPage`, `isLanguage`                          |
| `to`        | The input converted to another shape                        | `toLanguage`, `toSitemapItem`                          |
| `create`    | A new value built from parts                                | `createCachedRequest`, `createCrow`, `createReveal`    |
| `normalize` | The same kind of value, in canonical form                   | `normalizeSearchText`                                  |
| `handle`    | Nothing; it reacts to an event                              | `handlePointerDown`, `handleKeyDown`                   |

### Identifiers

| Kind                    | Case                                  | Example                                             |
| ----------------------- | ------------------------------------- | --------------------------------------------------- |
| Functions and variables | camelCase                             | `getOtherLanguage`, `otherLanguage`                 |
| Types and components    | PascalCase                            | `Strings`, `AlternateLanguageLinks`, `PostHog`      |
| Constants               | camelCase                             | `languages`, `defaultLanguage`                      |
| Boolean variables       | camelCase starting with `is` or `has` | `isVercelBuild`                                     |
| CSS classes             | kebab-case                            | `section-head`                                      |
| Custom properties       | `--<group>-<name>`                    | `--docs-accent`, `--color-focus`, `--width-content` |
| Script hooks            | `data-<role>`                         | `data-theme-toggle`, `data-page-key`                |

## Patterns

### ✅ Correct

```ts
import type { Language, LanguageDetails } from '@/types/language.types'

export const defaultLanguage: Language = 'pt-br'

export const getLanguageDetails = (language: Language): LanguageDetails => {
  return details[language]
}
```

### 🚫 Wrong

```ts
// src/utils/idioma.ts
export default function idiomaAtual(locale: string): string {
  return locale === 'pt-BR' ? 'pt-br' : 'en-us'
}
```

> The file name has no `.utils.ts` suffix and is in Portuguese, the function is a default export with a Portuguese name and no verb prefix, and the `'pt-BR'` comparison never matches the lowercase locale that Astro puts in `Astro.currentLocale`, so every page falls through to English.
