/** Whether a link points at the page already open, with no anchor to scroll to. */
export const isCurrentPageLink = (href: string): boolean => {
  const url = new URL(href, location.href)

  return (
    url.origin === location.origin &&
    url.pathname === location.pathname &&
    url.search === location.search &&
    url.hash === ''
  )
}
