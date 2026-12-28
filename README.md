<h1 align="center">💼 portfolio</h1>

<br>

<h3 align="center">The device behind petri.zip.<br>A bilingual portfolio built with Astro, plain TypeScript and live data from my homelab</h3>

<p align="center">
  <a href="https://petri.zip"><img alt="Website" src="https://img.shields.io/website?url=https%3A%2F%2Fpetri.zip&label=petri.zip" /></a> <a href="https://github.com/Petri-Hub/portfolio/actions/workflows/quality.yml"><img alt="Quality" src="https://img.shields.io/github/actions/workflow/status/Petri-Hub/portfolio/quality.yml?branch=production&label=quality&logo=githubactions&logoColor=white" /></a> <a href="https://github.com/Petri-Hub/portfolio/commits/production"><img alt="Last commit" src="https://img.shields.io/github/last-commit/Petri-Hub/portfolio" /></a>
</p>

<br>

## About

> **TL;DR:** my portfolio at [petri.zip](https://petri.zip), a documentation site shown on the screen of a small desk device in Portuguese and English, with zero UI frameworks and live data from my homelab, Wakapi, GitHub and blog. The design, plan and architecture decisions live in [`docs/`](docs/brief.md).

## What's inside

```sh
├── .claude  # rules agents follow, one concern per file
├── .github  # quality gate (format, lint, build, Lighthouse 100) and scheduled rebuilds
├── docs     # brief, waves, design spec, research and ADRs
├── infra    # Terraform for the petri.zip DNS records on Cloudflare
├── public   # static files, localized Open Graph preview images and resume PDFs
└── src      # bilingual pages, device shell and scripts, live data clients, dictionaries and styles
```

## Technologies

<table align="center">
  <tr>
    <td align="center" width="96"><img src="https://cdn.simpleicons.org/astro" width="48" height="48" alt="Astro" /><br>Astro</td>
    <td align="center" width="96"><img src="https://cdn.simpleicons.org/typescript" width="48" height="48" alt="TypeScript" /><br>TypeScript</td>
    <td align="center" width="96"><img src="https://cdn.simpleicons.org/vercel/9198A1" width="48" height="48" alt="Vercel" /><br>Vercel</td>
    <td align="center" width="96"><img src="https://cdn.simpleicons.org/cloudflare" width="48" height="48" alt="Cloudflare" /><br>Cloudflare</td>
    <td align="center" width="96"><img src="https://cdn.simpleicons.org/terraform" width="48" height="48" alt="Terraform" /><br>Terraform</td>
    <td align="center" width="96"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" width="48" height="48" alt="GitHub Actions" /><br>GitHub Actions</td>
  </tr>
</table>

## Roadmap

### Done

- ✅ Astro 7 foundation deployed on Vercel, with strict TypeScript and bilingual routing (`/pt-br` and `/en-us`)
- ✅ Automated quality gate holding Lighthouse at 100 across audited routes, plus analytics behind a first-party proxy
- ✅ SEO basics: canonical links, alternate language tags, structured data, sitemap and localized Open Graph preview images
- ✅ Device shell (`DocsLayout`) with self-hosted Departure Mono and IBM Plex Sans, Field Manual light and dark modes, dotted page transitions, interactive cables, desk reveal, synthesized Web Audio sounds and a first-visit crow loader
- ✅ Portfolio pages: Introduction, Experience, Stack, Projects (with rendered READMEs, Mermaid diagrams and live open source contributions), About, AI agents, Homelab, Activity, Apps, printable Resume with PDF download, Contact, Blog, Terminal (with Snake), Trash and Command Palette
- ✅ Live data from the homelab (Gatus), coding time tracker (Wakapi), GitHub and blog (PLOG RSS), refreshed on a schedule
- ✅ Full Brazilian Portuguese translation and accessibility pass across both modes

### Open

- ⬜ GitHub achievements displayed on the website

## Visiting

Quicker to poke around than to read about: [petri.zip](https://petri.zip).

## License

The code is under the [MIT License](LICENSE). The content is not: the text about me, images, my resume and other personal material on the site are © Fernando Petri, all rights reserved.
