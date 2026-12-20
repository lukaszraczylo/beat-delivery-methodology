<script setup>
import { computed } from 'vue'
import { EVIDENCE } from '@/lib/evidence'
import { splitCitations } from '@/lib/citations'
import { useReveal } from '@/composables/useReveal'

const props = defineProps({
  /** [{ label, value, display, note, evidence: 'research'|'practice'|'default' }] */
  items: { type: Array, required: true },
  unit: { type: String, default: 'minutes' }
})

const max = computed(() => Math.max(...props.items.map((i) => i.value)))
const share = (item) => Math.max(1, Math.round((item.value / max.value) * 100))
const { target, revealed } = useReveal()
</script>

<template>
  <ul ref="target" class="space-y-7">
    <li v-for="item in items" :key="item.label">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <p class="font-display text-2xl">{{ item.label }}</p>
        <p class="font-mono text-sm text-muted-foreground">{{ item.display }}</p>
      </div>
      <div class="mt-2 h-5 bg-border" role="img" :aria-label="`${item.label}: ${item.value} ${unit}`">
        <div
          class="bar-fill h-full"
          :class="[EVIDENCE[item.evidence].fill, EVIDENCE[item.evidence].ring, `bar-w-${share(item)}`]"
          :data-in="revealed"
        ></div>
      </div>
      <p v-if="item.note" class="mt-2 text-foreground/80">
        <template v-for="(part, i) in splitCitations(item.note)" :key="i">
          <span v-if="part.text">{{ part.text }}</span>
          <RouterLink v-else to="/reference" class="mx-0.5 font-mono text-xs text-primary underline underline-offset-4">{{ part.cite }}</RouterLink>
        </template>
      </p>
    </li>
  </ul>
</template>
