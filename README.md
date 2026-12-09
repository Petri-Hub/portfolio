<h1 align="center">💼 portfolio</h1>

<br>

<h3 align="center">The page behind petri.zip.<br>A single screen that says who I am, while the real portfolio is built</h3>

<p align="center">
  <a href="https://petri.zip"><img alt="Website" src="https://img.shields.io/website?url=https%3A%2F%2Fpetri.zip&label=petri.zip" /></a> <a href="https://github.com/Petri-Hub/portfolio/actions/workflows/quality.yml"><img alt="Quality" src="https://img.shields.io/github/actions/workflow/status/Petri-Hub/portfolio/quality.yml?branch=production&label=quality&logo=githubactions&logoColor=white" /></a> <a href="https://github.com/Petri-Hub/portfolio/commits/production"><img alt="Last commit" src="https://img.shields.io/github/last-commit/Petri-Hub/portfolio" /></a>
</p>

<br>

## About

> **TL;DR:** a temporary page while the real portfolio is rebuilt in Astro, in waves. The plan and its decisions live in [`docs/`](docs/brief.md).

## What's inside

```sh
├── .claude  # rules agents follow, one concern per file
├── .github  # quality gate: format, lint, type check, build and Lighthouse on every pull request
├── docs     # the rebuild brief, waves, research and decisions (ADRs)
├── infra    # Terraform for the petri.zip DNS records on Cloudflare
├── public   # static files served as-is
└── src      # pages in Portuguese and English, layouts, strings and styles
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

- ✅ Astro 7 foundation deployed on Vercel, with strict TypeScript and bilingual routing
- ✅ Automated quality gate holding Lighthouse at 100, plus analytics behind a first-party proxy
- ✅ SEO basics: canonical links, alternate language tags, structured data and sitemap
- ✅ Bloom desktop shell with self-hosted fonts, light and dark themes, smooth window transitions and a live topography wallpaper
- ✅ Bare desktop view, desktop 404 dialog and standalone 500 error page

### Open

- ⬜ Portfolio windows: README, printable resume, experience timeline, stack, contact, about and trash
- ⬜ Live data from the homelab, coding time tracker, GitHub and blog
- ⬜ GitHub achievements displayed on the website
- ⬜ Interactive apps: Activity Monitor, Projects browser, Blog reader, command palette and terminal
- ⬜ Full Portuguese translation and social link preview images

## Visiting

It's a single page, quicker to see than to describe: [petri.zip](https://petri.zip).

## License

The code is under the [MIT License](LICENSE). The content is not: the text about me, images, my resume and other personal material on the site are © Fernando Petri, all rights reserved.
