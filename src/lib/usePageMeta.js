import { useEffect } from 'react'

const SITE_NAME = 'Heroes United FC'

export const DEFAULT_DESCRIPTION =
  'Heroes United FC is a nonprofit community soccer program in North Texas creating inclusive opportunities for neurodivergent athletes to play, grow, and make friends. Join us as a player, volunteer, or supporter.'

function setMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

// Sets the browser tab title and the search description for the current page.
// Pass `noindex: true` on pages search engines should not list (the 404 page).
// Note: link previews (iMessage, Facebook...) don't run JavaScript, so they
// always use the site-wide tags in index.html instead.
export function usePageMeta({ title, description = DEFAULT_DESCRIPTION, noindex = false }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
    setMeta('description', description)

    if (noindex) {
      setMeta('robots', 'noindex')
      return () => document.head.querySelector('meta[name="robots"]')?.remove()
    }
    return undefined
  }, [title, description, noindex])
}
