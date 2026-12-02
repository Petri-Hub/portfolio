# 0010. MIT for the code, personal content reserved

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

The repository is public, and its setup is meant to be reusable, by others and by Petri's own projects. The text about Petri, his photo and his resume are personal and shouldn't be republished as someone else's. PLOG has no license yet.

## Decision

- The code is under the MIT License (`LICENSE`), and `package.json` declares `"license": "MIT"`.
- The README states that the site's content (the text about Petri, images, the resume and other personal material) is © Fernando Petri, all rights reserved, and is not covered by the MIT License.

## Consequences

- Anyone can reuse the setup, components and configuration with attribution.
- Content files stay copyrighted even though they sit in a public, MIT-licensed repository, so the README notice has to stay accurate as content is added.
