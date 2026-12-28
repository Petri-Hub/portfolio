---
paths:
  - 'src/types/**'
---

# Types

## Purpose

> The types folder holds the types that more than one file uses: the language, the per-language link map and the shape of the dictionaries. Each type is derived from its source wherever one exists, so it changes when the source changes instead of drifting from it. This rule covers what belongs in the folder and how those types are written. It does not cover component props, which stay in their component or layout (`astro-component.md`, `layout.md`), or file names (`nomenclature.md`).

## Rules

### ✅ Do

| Rule                               | Directive                                                                                                                                                                                                         |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Share only what two files use**  | Put a type here when a second file needs it, and keep single-file types such as a layout's `Props` next to their use. A shared folder full of one-use types hides which ones are contracts.                       |
| **Derive from the source**         | Build types from what already defines them, as `AlternateLanguageLinks` is `Record<Language, string>` and components take `Strings['site']`. Derived types follow dictionary changes without edits.               |
| **Map every language with Record** | Type per-language data as `Record<Language, T>`, as `AlternateLanguageLinks` and the `dictionaries` table in `strings.ts` are. The compiler then requires an entry for every language, including one added later. |
| **Declare with `type`**            | Write `type Name = { ... }` and never `interface`. ESLint's `consistent-type-definitions` rejects `interface`, and one declaration style keeps every file alike.                                                  |
| **Import types as types**          | Use `import type` for every import in a types file, `consistent-type-imports` included. The import disappears from the build, so a type never pulls runtime code in.                                              |
| **Keep helper types private**      | Leave a type that only builds an exported one unexported, as `ErrorStrings` is in `i18n.types.ts`. Fewer exports mean fewer names to keep stable.                                                                 |

### 🚫 Don't

| Rule                    | Directive                                                                                                                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No runtime code**     | Don't put values, constants or functions in a types file; put them in a util. Types files compile away, so code in them surprises every reader who expects only types.        |
| **No redeclared types** | Don't declare a type that already exists here, such as a local `Language` in a util or a layout. Two declarations drift apart and the compiler can't tell which one is right. |
| **No loose maps**       | Don't type per-language data as `{ [key: string]: T }` or `Record<string, T>`. They accept any key and require none, so a missing language compiles.                          |

## Patterns

### ✅ Correct

```ts
export type Language = 'pt-br' | 'en-us'

export type AlternateLanguageLinks = Record<Language, string>
```

```ts
type ErrorStrings = {
  title: string
  heading: string
  description: string
  back: string
}

export type Strings = {
  site: {
    name: string
    language: string
  }
  errors: Record<404 | 500, ErrorStrings>
}
```

### 🚫 Wrong

```ts
import { type Language } from '@/types/language.types'

export const languages = ['pt-br', 'en-us']

export interface AlternateLanguageLinks {
  [language: string]: string
}
```

> `import { type ... }` is not the `import type` form that ESLint requires, the `languages` constant puts runtime code in a file readers expect to compile away, and it repeats a list that `locale.utils.ts` already owns. `interface` is rejected by ESLint, and the index signature accepts any key and requires none, so a layout can pass links for one language and the compiler stays quiet.
