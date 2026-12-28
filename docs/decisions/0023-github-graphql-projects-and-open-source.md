# 0023. GitHub GraphQL queries for projects, open source contributions and in-process request caching

- **Status:** Accepted
- **Date:** 2026-12-28

## Context

The redesigned Projects, Homelab and AI agents pages need richer build-time GitHub data than the REST endpoints used in Wave 5: per-repository language shares and total commit counts, bucketed commit histories across each repository's lifespan, opened and merged pull request counts for AI agents, and public pull requests and issues Petri opened in other people's repositories (`OpenSource.astro`).

Fetching language breakdowns and commit counts for every public repository over REST would multiply build-time API calls. In addition, GitHub's GraphQL `search` returned empty results with the site's token when pull requests and issues were requested in a single combined query, and repeated page renders during development and builds were re-requesting identical upstream data from GitHub, Wakapi, Gatus and PLOG.

## Decision

- Query public non-fork owned repositories (`getGithubProjects`), bucketed commit histories (`getCommitHistory`, up to 26 slices per repository) and external open source contributions (`getOpenSourceItems`) through GitHub's GraphQL API in `src/services/github.service.ts`, validated with runtime type guards before returning typed records.
- Fetch open source pull requests and issues as two separate aliased `search` fields (`pulls` and `issues`, each filtering `author:Petri-Hub -user:Petri-Hub is:public sort:created-desc`) inside a single GraphQL request, then merge and sort them newest first.
- Keep explicit exclusion lists in `src/services/github.service.ts` to filter out non-project repositories (profile README, personal notes and technical tests) and non-open-source external repositories (such as a college assignment and a game played through issues).
- Wrap build-time service calls in `createCachedRequest` (`src/utils/request.utils.ts`), which caches resolved promises in memory for one hour within the running process and evicts rejected promises on failure. Leave the live `/api/lab` endpoint (`getLabStatus`) uncached so runtime polling stays fresh.

## Alternatives considered

- **Maintaining a hand-edited list of open source contributions in `src/data/`:** goes stale as soon as Petri opens or merges a new pull request, contradicting the live-data principle.
- **Querying each repository's languages and commits through REST:** consumes dozens of extra requests per build and slows down scheduled rebuilds.
- **No in-process cache during dev and build:** every page layout rendering `DocsLayout` plus its own sections re-queried GitHub and Wakapi repeatedly within the same build or dev session.

## Consequences

- Projects, AI agents and open source contributions stay current automatically on each scheduled rebuild (ADR 0016), and local development responds in milliseconds after the first request.
- If `GITHUB_TOKEN` is missing or GitHub fails during a build, `getOpenSourceItems` and `getGithubProjects` fall back to empty lists so deploys still succeed.
- Adding a new non-project repository or external repo to ignore requires updating the filter lists in `src/services/github.service.ts`.
