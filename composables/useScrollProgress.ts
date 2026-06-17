/**
 * Returns a reactive 0–100 number representing page scroll progress.
 * SSR renders 0; the value updates on the client after mount.
 */
export function useScrollProgress() {
  const progress = ref(0)
  let onScroll: (() => void) | null = null

  onMounted(() => {
    onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      progress.value = max > 0 ? (doc.scrollTop / max) * 100 : 0
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  })

  onUnmounted(() => {
    if (onScroll) window.removeEventListener('scroll', onScroll)
  })

  return progress
}
