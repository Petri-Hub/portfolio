# petri.zip

## Intro

petri.zip is Petri's portfolio, published in Brazilian Portuguese and English. It is a static Astro 7 site with Astro components, TypeScript in strict mode and no UI framework, deployed on Vercel. Every route exists under `/pt-br` and `/en-us`. It shares its setup with PLOG, Petri's blog (`Petri-Hub/plog`), and is being rebuilt in waves: `docs/brief.md` says what is being built and why, `docs/waves.md` where the work stands, and `docs/decisions/` why it is built this way.

## Core principles

These apply to every task, whatever the files involved.

1. **Both languages, always.** Anything a visitor sees exists in Portuguese and in English. A change that adds or edits one locale and leaves the other behind is unfinished.
2. **Docs before memory.** Astro 7 is recent, and model memory of its APIs is often wrong. Check the Astro documentation below, or an Astro docs MCP server when your harness has one, before using or describing an Astro API, and say so when you could not verify something.
3. **New patterns are proposed, not introduced.** A new folder, file kind, dependency, data shape or integration is Petri's decision. Propose it with the reason, wait for agreement, then record it as the next ADR in `docs/decisions/`.
4. **Simple design.** Write code by Kent Beck's rules of simple design, and review it for simplification before committing. Use the `style` and `simplify` skills when your harness has them.
5. **Every change arrives as a pull request.** Branch from `production`, write Conventional Commits in English, and open one pull request per feature. Each wave in `docs/waves.md` ships as one or more pull requests, listed and linked there. `production` is what Vercel deploys.
6. **The repository is public.** Facts about Petri come from private sources with their own privacy rules. Read `docs/research/content-sources.md` before writing any copy about him, and never move private material into this repository, its commits or its pull requests.
7. **Follow the design doc.** The visual direction is recorded in `docs/design.md`. Don't introduce new fonts, palettes, skins or visual flourishes outside it without Petri's agreement.

## Rules

Coding conventions live in `.claude/rules/`, one concern per file. A rule without `paths` frontmatter applies to every task. A rule with `paths` applies to the files its globs match.

- **Claude Code** loads them automatically: rules without `paths` at the start of a session, path-scoped rules when a matching file is read.
- **Other agents** load nothing automatically. Before starting a task, read every rule in `.claude/rules/` that has no `paths` frontmatter. Before reading or editing a file, read every rule whose `paths` globs match it.

### Read when you are…

Some tasks need a rule or doc before any matching file is open. Read these while planning.

| Task                                                      | Read                                                                      |
| --------------------------------------------------------- | ------------------------------------------------------------------------- |
| Adding a page, which means adding it in both locales      | `.claude/rules/components/routing/page.md`                                |
| Adding a component, a layout or browser device code       | `.claude/rules/components/presentation/astro-component.md` or `layout.md` |
| Changing page titles, the `<head>` or the heading outline | `.claude/rules/concerns/seo-accessibility.md`                             |
| Changing anything visual: colors, fonts, layout or motion | `.claude/rules/concerns/styling.md` and `docs/design.md`                  |
| Writing or changing copy about Petri                      | `docs/research/content-sources.md`                                        |
| Adding a dependency, an integration or a new kind of file | `.claude/rules/foundation/architecture.md` and `docs/decisions/`          |
| Starting the next piece of the rebuild                    | `docs/brief.md` and `docs/waves.md`                                       |

## Development

Copy `.env.example` to `.env` and fill in `GITHUB_TOKEN`, which the pages need to build (ADR 0023). Without the PostHog values, PostHog stays off and its script throws an error in the browser console during development. Without the Wakapi keys, the coding hours stay empty. Then start the dev server in the background, so it doesn't block your session:

```sh
pnpm astro dev --background
```

Manage it with `pnpm astro dev status`, `pnpm astro dev logs` and `pnpm astro dev stop`.

| Command       | Use                                                                               |
| ------------- | --------------------------------------------------------------------------------- |
| `pnpm build`  | Type-check with `astro check`, then build; it must pass before you hand work back |
| `pnpm lint`   | Run ESLint; it must pass with no errors and no new exceptions                     |
| `pnpm format` | Format the repository with Prettier; the pre-commit hook formats staged files     |

Every pull request runs `.github/workflows/quality.yml`: the Prettier check, ESLint, `pnpm build` and Lighthouse, which requires 100 in all four categories on the pages listed in `lighthouserc.json`. A pull request that fails it isn't ready for review.

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
- [Deploying to Vercel](https://docs.astro.build/en/guides/integrations-guide/vercel/)
