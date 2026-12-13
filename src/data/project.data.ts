import type { ProjectRecord } from '@/types/content.types'

export const featuredProjects: readonly ProjectRecord[] = [
  {
    id: 'lab',
    year: 2026,
    live: 'lab',
    stack: [
      { label: 'Linux', mark: 'linux' },
      { label: 'Terraform', mark: 'terraform' },
      { label: 'Docker Compose', mark: 'docker' },
      { label: 'Tailscale', mark: 'tailscale' },
      { label: 'Cloudflare', mark: 'cloudflare' },
    ],
    links: [
      { kind: 'repository', href: 'https://github.com/Petri-Hub/lab' },
      { kind: 'status', href: 'https://lab-health.petri.zip/' },
    ],
  },
  {
    id: 'pepper',
    year: 2026,
    stack: [
      { label: 'Hermes' },
      { label: 'Python', mark: 'python' },
      { label: 'MCP', mark: 'modelcontextprotocol' },
      { label: 'Modal', mark: 'modal' },
    ],
    links: [{ kind: 'repository', href: 'https://github.com/Petri-Hub/pepper' }],
  },
  {
    id: 'plog',
    year: 2026,
    live: 'plog',
    stack: [
      { label: 'Astro', mark: 'astro' },
      { label: 'TypeScript', mark: 'typescript' },
      { label: 'Preact', mark: 'preact' },
      { label: 'Vercel', mark: 'vercel' },
    ],
    links: [
      { kind: 'blog', href: 'https://blog.petri.zip/' },
      { kind: 'repository', href: 'https://github.com/Petri-Hub/plog' },
    ],
  },
  {
    id: 'demiurge',
    year: 2026,
    stack: [
      { label: 'Claude Code', mark: 'claude' },
      { label: 'Markdown', mark: 'markdown' },
      { label: 'MIT' },
    ],
    links: [{ kind: 'repository', href: 'https://github.com/Petri-Hub/demiurge' }],
  },
  {
    id: 'fam-mcp',
    year: 2026,
    live: 'fam-mcp',
    stack: [
      { label: 'Python', mark: 'python' },
      { label: 'MCP', mark: 'modelcontextprotocol' },
    ],
    links: [
      { kind: 'repository', href: 'https://github.com/Petri-Hub/fam-mcp' },
      { kind: 'pypi', href: 'https://pypi.org/project/fam-mcp/' },
    ],
  },
  {
    id: 'roblox-with-swe',
    year: 2026,
    stack: [
      { label: 'Roblox', mark: 'roblox' },
      { label: 'Luau' },
      { label: 'GitHub Actions', mark: 'githubactions' },
    ],
    links: [
      { kind: 'repository', href: 'https://github.com/Petri-Hub/roblox-with-swe' },
      { kind: 'play', href: 'https://www.roblox.com/games/138015860615681' },
    ],
  },
]

export const emojiTints: Readonly<Record<string, string>> = {
  '🧰': '#d23f3a',
  '🐦': '#3a8fd6',
  '🖋': '#56657a',
  '🏺': '#c4683a',
  '🎓': '#4b4f66',
  '🧪': '#25a99a',
  '🍋': '#e2bb17',
}
