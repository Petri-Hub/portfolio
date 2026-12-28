/** What scrolls: the glass of the device on a computer, and the whole page on a phone. */
export const getScroller = (): HTMLElement => {
  const glass = document.querySelector<HTMLElement>('[data-scroller]')

  return glass && getComputedStyle(glass).overflowY === 'auto' ? glass : document.documentElement
}

/** Listens to both, since the window can change from one size to the other. */
export const watchScroll = (react: () => void, signal: AbortSignal): void => {
  document
    .querySelector('[data-scroller]')
    ?.addEventListener('scroll', react, { signal, passive: true })
  window.addEventListener('scroll', react, { signal, passive: true })
  window.addEventListener('resize', react, { signal })
}
