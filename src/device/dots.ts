import { dotGlyphs } from '@/data/pixel.data'
import { dotRows, toDots } from '@/utils/dots.utils'

const svgNamespace = 'http://www.w3.org/2000/svg'

/** Writes another text on a dot display. Dots that stay lit don't move. */
export const writeDots = (display: Element | null, text: string): void => {
  if (!display || display.getAttribute('data-text') === text) {
    return
  }

  const { columns, dots } = toDots(text, dotGlyphs)
  const circles = [...display.querySelectorAll('circle')]
  display.setAttribute('viewBox', `0 0 ${columns} ${dotRows}`)
  display.setAttribute('data-text', text)
  display.removeAttribute('aria-hidden')
  display.setAttribute('role', 'img')
  display.setAttribute('aria-label', text)

  dots.forEach(({ x, y, isOn }, index) => {
    const circle = circles[index] ?? document.createElementNS(svgNamespace, 'circle')
    circle.setAttribute('cx', `${x + 0.5}`)
    circle.setAttribute('cy', `${y + 0.5}`)
    circle.setAttribute('r', '0.44')
    circle.toggleAttribute('data-on', isOn)

    if (!circle.parentNode) {
      display.append(circle)
    }
  })
  circles.slice(dots.length).forEach((circle) => circle.remove())
}
