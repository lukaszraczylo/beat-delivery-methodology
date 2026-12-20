import { ref } from 'vue'

const RESET_MS = 2500

/** Copy text to the clipboard and expose a short-lived `copied` flag. */
export const useCopy = () => {
  const copied = ref(false)
  const failed = ref(false)
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      copied.value = true
      failed.value = false
    } catch {
      copied.value = false
      failed.value = true
    }
    setTimeout(() => { copied.value = false; failed.value = false }, RESET_MS)
  }
  return { copied, failed, copy }
}
