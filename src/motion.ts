import { useEffect, type RefObject } from 'react'

/** Motion helpers shared by the story pages (see src/Living.tsx). */

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Sections marked `data-reveal` inside the container fade in as they scroll
 * into view. Anything already on screen, or already scrolled past (a jump to
 * the bottom), is shown at once. Content is only hidden while this hook runs,
 * so without JavaScript or with reduced motion everything is simply there.
 */
export function useReveal(container: RefObject<HTMLElement | null>, deps: unknown[]) {
  useEffect(() => {
    const root = container.current
    if (!root || prefersReducedMotion()) return
    let waiting = [...root.querySelectorAll<HTMLElement>('[data-reveal]')].filter(
      (item) => item.getBoundingClientRect().top >= window.innerHeight,
    )
    for (const item of waiting) item.classList.add('will-reveal')
    let frame = 0
    const check = () => {
      frame = 0
      const line = window.innerHeight * 0.92
      waiting = waiting.filter((item) => {
        if (item.getBoundingClientRect().top < line) {
          item.classList.add('shown')
          return false
        }
        return true
      })
      if (waiting.length === 0) stop()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    const stop = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      stop()
      cancelAnimationFrame(frame)
      for (const item of waiting) item.classList.remove('will-reveal')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
