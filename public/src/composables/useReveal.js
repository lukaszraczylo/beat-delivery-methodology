import { onBeforeUnmount, onMounted, ref } from 'vue'

const REVEAL_THRESHOLD = 0.25

/** `revealed` turns true once, when `target` first scrolls into view. */
export const useReveal = (threshold = REVEAL_THRESHOLD) => {
  const target = ref(null)
  const revealed = ref(false)
  let observer = null

  onMounted(() => {
    if (!('IntersectionObserver' in window) || !target.value) {
      revealed.value = true
      return
    }
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        revealed.value = true
        observer.disconnect()
      },
      { threshold }
    )
    observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())

  return { target, revealed }
}
