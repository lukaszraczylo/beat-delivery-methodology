<script setup>
import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ScrollProgress } from '@perfect-design/ui'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'

const route = useRoute()
const mainRef = ref(null)

// Hash history reads `#main-content` as a route, so the skip link moves focus itself.
const skipToMain = () => {
  mainRef.value?.focus()
  mainRef.value?.scrollIntoView()
}

watch(
  () => route.fullPath,
  async () => {
    const title = route.meta.title
    document.title = title ? `${title} — BEAT® Manifesto` : 'BEAT® Manifesto'
    const hadFocus = document.activeElement !== null && document.activeElement !== document.body
    await nextTick()
    if (hadFocus) mainRef.value?.focus()
  },
  { immediate: true }
)
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a class="skip-link print:hidden" href="#main-content" @click.prevent="skipToMain">Skip to main content</a>
    <ScrollProgress class="print:hidden" size="sm" label="Reading progress" />
    <SiteHeader class="print:hidden" />
    <main id="main-content" ref="mainRef" tabindex="-1" class="flex-1 outline-none">
      <router-view />
    </main>
    <SiteFooter class="print:hidden" />
  </div>
</template>
