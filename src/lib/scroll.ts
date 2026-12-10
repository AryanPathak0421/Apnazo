export function scrollToId(id: string) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  const top = el.getBoundingClientRect().top + window.scrollY - 64
  window.scrollTo({ top, behavior: 'smooth' })
  return true
}

/** Registry filled by the horizontal story section so other sections can deep-link to a panel. */
export const story: { keys: string[]; start: () => number; end: () => number; pinned: boolean } = { keys: [], start: () => 0, end: () => 0, pinned: false }

export function scrollToService(key: string) {
  const i = story.keys.indexOf(key)
  if (story.pinned && i >= 0) {
    const s = story.start(), e = story.end()
    window.scrollTo({ top: s + (i / (story.keys.length - 1)) * (e - s) + 2, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(`story-${key}`) ?? document.getElementById('experience')
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}
