import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ALLOWED_SECTIONS = new Set(['visit', 'faq'])

/**
 * Scrolls to a page section when HashRouter-safe `?section=` is present.
 * Prefer search params over URL fragments, which conflict with HashRouter.
 */
export default function useSectionScroll() {
  const { search } = useLocation()

  useEffect(() => {
    const section = new URLSearchParams(search).get('section')
    if (!section || !ALLOWED_SECTIONS.has(section)) return

    const frame = window.requestAnimationFrame(() => {
      const el = document.getElementById(section)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [search])
}
