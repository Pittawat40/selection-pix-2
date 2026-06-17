/**
 * Adds the `in` class to every `.reveal` element when it scrolls into view.
 * Runs only on the client (onMounted), so it is SSG-safe.
 */
export function useReveal() {
  let io: IntersectionObserver | null = null

  onMounted(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }

    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )

    els.forEach((el) => io!.observe(el))
  })

  onUnmounted(() => io?.disconnect())
}
