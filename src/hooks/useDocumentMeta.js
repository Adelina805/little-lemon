import { useEffect } from 'react'

/**
 * Sets document.title and the primary meta description for the current route.
 * Static index.html remains the source of truth for first paint / non-JS crawlers.
 */
export default function useDocumentMeta(title, description) {
  useEffect(() => {
    if (title) {
      document.title = title
    }

    if (!description) return

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', description)
  }, [title, description])
}
