# Code Quality

## Purpose

> The portfolio is a small site, and it should stay small enough for one person to read in full. Good code here is TypeScript in strict mode whose names and types explain it, with the smallest design that does the job and nothing written for cases nobody hits. ESLint, Prettier and `astro check` enforce the mechanical part, so this rule is about the judgment they can't make. It covers typing, simplicity, comments, error handling, linting and formatting in every `.ts` and `.astro` file. It does not cover where files go (`architecture.md`) or what they are called (`nomenclature.md`).

## Rules

### ✅ Do

| Rule                                      | Directive                                                                                                                                                                                                                                           |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Write TypeScript**                      | Write `.ts` and typed `.astro` frontmatter under the strict `astro/tsconfigs/strict` config. Use JavaScript only where a tool can't take TypeScript, such as `eslint.config.js`, and say why in the pull request.                                   |
| **Type every boundary**                   | Give every exported function explicit parameter and return types, as in `(language: Language): Language`, and type component and layout input through `Props`. A changed contract then fails where it is defined, not at a caller three files away. |
| **Build the smallest thing that works**   | Solve the case in front of you, without options, parameters or branches for cases that don't exist yet. Every speculative branch is code someone has to read and keep working.                                                                      |
| **Let names and types explain the code**  | Extract a well-named helper or type instead of explaining a block with a comment, as `getOtherLanguage` does for the language switch. Names are checked by the compiler and stay true, while comments drift from the code they describe.            |
| **Narrow instead of asserting**           | Handle `null` and `undefined` with a check that narrows the type, such as `if (!other)` followed by a `throw`, or a type guard such as `isLanguage`. The check proves the value exists, so the compiler keeps protecting every line after it.       |
| **Fail the build with a clear message**   | When data that must exist is missing, throw an `Error` whose message names the bad value, as `toLanguage` does with the locale. The site is static, so a thrown error stops a broken page from being deployed and the message says what to fix.     |
| **Run the gate before handing work back** | Run `pnpm lint` and `pnpm build` (which runs `astro check`), and `pnpm format` for formatting. CI runs the Prettier check, lint, build and Lighthouse in that order, and a pull request that fails any of them isn't ready for review.              |
| **Keep configuration in the environment** | Read configuration through `import.meta.env`, such as `PUBLIC_POSTHOG_PROJECT_TOKEN`, and commit only placeholder values in `.env.example`. Petri keeps the real values in 1Password and in Vercel, and `.env` stays out of git.                    |

### 🚫 Don't

| Rule                                | Directive                                                                                                                                                                                                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **No escape hatches**               | Don't use `any`, non-null assertions (`!`) or `as` casts to quiet the compiler; narrow with a check or fix the type instead. Each one turns a compile-time error into a runtime one exactly where types were supposed to protect you.                                    |
| **No new lint exceptions**          | Don't add `eslint-disable` comments, rule overrides or new ignore patterns without Petri's agreement. The only exception is PostHog's loader stub in `PostHog.astro`, kept verbatim from PostHog so that updating it stays a copy and paste. Fix the code, not the rule. |
| **No comments that restate code**   | Don't add comments, commented-out code or TODOs; write a comment only for what the code can't say, such as a workaround with a link to its cause, and put open work in `docs/waves.md`. Git history already keeps old code, and stale comments mislead.                  |
| **No duplicate helpers**            | Don't write a helper before checking `src/utils/` for one that does the same job; extend or reuse it instead. Two implementations of one rule drift apart, so a fix lands in one copy while the other keeps the bug.                                                     |
| **No debug leftovers**              | Don't leave `console.log` calls (ESLint's `no-console` fails them), placeholder text or placeholder errors such as `throw new Error('teste')`. Placeholders ship in the build and make a real failure impossible to diagnose.                                            |
| **No abstractions with one caller** | Don't add factories, generic wrappers or config objects for a single use; write the direct code instead. Indirection with one caller costs every reader an extra hop and saves nothing.                                                                                  |
| **No secrets in tracked files**     | Don't write a token, key or connection string into any tracked file, example files included. If a task needs a real value in a tracked file, stop and report the file and the variable to Petri.                                                                         |

## Reference

### What `pnpm lint` enforces

| ESLint rule                                           | Effect                                                                                |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `@typescript-eslint/consistent-type-assertions`       | `assertionStyle: 'never'`: no `as` assertions                                         |
| `@typescript-eslint/consistent-type-definitions`      | `type` instead of `interface`                                                         |
| `@typescript-eslint/consistent-type-imports`          | `import type` for imports used only as types                                          |
| `no-console`                                          | No `console.*` calls                                                                  |
| `no-restricted-syntax` (`src/**/*.ts`)                | No default exports                                                                    |
| `tseslint.configs.strict`                             | typescript-eslint's strict set, which bans `any` and non-null assertions among others |
| `astro.configs['jsx-a11y-strict']`                    | Strict accessibility checks on `.astro` templates                                     |
| `js.configs.recommended`, `astro.configs.recommended` | The base sets for JavaScript and `.astro` files                                       |

The single override in `eslint.config.js` turns off `no-unused-expressions`, `no-var` and `prefer-rest-params` for the script inside `PostHog.astro`. Formatting is Prettier's job (`eslint-config-prettier` switches the overlapping rules off), with single quotes, no semicolons and lines up to 100 columns, `.astro` included through `prettier-plugin-astro`. `.editorconfig` sets UTF-8, LF, two-space indentation and a final newline. The Husky pre-commit hook formats staged files.

## Patterns

### ✅ Correct

```ts
export const getOtherLanguage = (language: Language): Language => {
  const other = languages.find((candidate) => candidate !== language)

  if (!other) {
    throw new Error(`No language other than "${language}" is supported`)
  }

  return other
}
```

### 🚫 Wrong

```ts
export const getOtherLanguage = (language: any) => {
  console.log(language)

  // TODO: handle more languages
  return (language === 'pt-br' ? 'en-us' : 'pt-br') as Language
}
```

> The `any` hides that the argument is a `Language`, and the `as` cast hides that the return type was never declared. The hard-coded pair breaks the moment a third language is added, while `getOtherLanguage` above reads `languages`. The `console.log` ships in the build, and the TODO belongs in `docs/waves.md`, not in the file.
