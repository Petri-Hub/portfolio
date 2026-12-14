import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri'
import satteriCallouts from 'satteri-callouts'

const owner = 'Petri-Hub'
const absoluteUrl = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i

const processor = createSatteriMarkdownProcessor({
  hastPlugins: [satteriCallouts()],
  shikiConfig: {
    themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    defaultColor: false,
  },
})

const toGithubUrl = (url: string, attribute: string, repository: string): string => {
  const path = url.replace(/^\.?\//, '')

  return attribute === 'src'
    ? `https://raw.githubusercontent.com/${owner}/${repository}/HEAD/${path}`
    : `https://github.com/${owner}/${repository}/blob/HEAD/${path}`
}

const resolveUrls = (html: string, repository: string): string => {
  return html.replace(/\b(href|src)="([^"]*)"/g, (match, attribute: string, url: string) => {
    return absoluteUrl.test(url)
      ? match
      : `${attribute}="${toGithubUrl(url, attribute, repository)}"`
  })
}

const openExternalLinksInNewTab = (html: string): string => {
  return html.replace(/<a\s[^>]*href="https?:[^>]*>/g, (tag) => {
    return tag.includes('target=') ? tag : tag.replace('<a ', '<a target="_blank" rel="noopener" ')
  })
}

const removeBadges = (html: string): string => {
  return html
    .replace(/<img\s[^>]*src="[^"]*shields\.io[^"]*"[^>]*>/g, '')
    .replace(/<a\s[^>]*>\s*<\/a>/g, '')
}

const replaceCheckboxes = (html: string): string => {
  return html.replace(/<input\s[^>]*type="checkbox"[^>]*>/g, (tag) => {
    return tag.includes('checked') ? '☑' : '☐'
  })
}

const headingLevelShift = 2
const lowestHeadingLevel = 6

const demoteHeadings = (html: string): string => {
  let previousLevel = headingLevelShift
  let openLevel = headingLevelShift

  return html.replace(/<(\/?)h([1-6])\b/g, (_match, slash: string, level: string) => {
    if (slash) {
      return `</h${openLevel}`
    }

    const demotedLevel = Math.min(Number(level) + headingLevelShift, lowestHeadingLevel)

    openLevel = Math.min(demotedLevel, previousLevel + 1)
    previousLevel = openLevel

    return `<h${openLevel}`
  })
}

export const renderReadme = async (markdown: string, repository: string): Promise<string> => {
  const { code } = await (await processor).render(markdown)

  const cleaned = replaceCheckboxes(removeBadges(code))

  return demoteHeadings(openExternalLinksInNewTab(resolveUrls(cleaned, repository)))
}
