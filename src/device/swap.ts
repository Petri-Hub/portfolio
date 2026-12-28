import { swapFunctions } from 'astro:transitions/client'

/** What the router writes on the page while it works. */
const routerAttributes = ['data-astro-transition', 'data-astro-transition-fallback']
const persisted = 'data-astro-transition-persist'

/** Only what is different, since each change on the root makes the browser style the whole page. */
const updateRoot = (next: HTMLElement): void => {
  const root = document.documentElement

  root.getAttributeNames().forEach((name) => {
    if (!next.hasAttribute(name) && !routerAttributes.includes(name)) {
      root.removeAttribute(name)
    }
  })
  next.getAttributeNames().forEach((name) => {
    const value = next.getAttribute(name) ?? ''

    if (root.getAttribute(name) !== value) {
      root.setAttribute(name, value)
    }
  })
}

/**
 * Puts the next page in place of this one. It does what the router does, in an order where the
 * browser styles only the page that arrives, and not also the one that is leaving.
 */
export const swapPage = (next: Document): void => {
  swapFunctions.deselectScripts(next)
  const restoreFocus = swapFunctions.saveFocus()

  document.body.querySelectorAll(`[${persisted}]`).forEach((kept) => {
    next.body.querySelector(`[${persisted}="${kept.getAttribute(persisted)}"]`)?.replaceWith(kept)
  })
  document.body.replaceWith(next.body)
  updateRoot(next.documentElement)
  swapFunctions.swapHeadElements(next)
  restoreFocus()
}
