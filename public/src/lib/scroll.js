/** Scroll to an element by id. Hash links cannot do this: the router owns the URL hash. */
export const scrollToId = (id) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
