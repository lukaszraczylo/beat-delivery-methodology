<script setup>
import { computed, ref } from 'vue'
import { Button, Text } from '@perfect-design/ui'
import SegmentedBar from '@/components/ui/SegmentedBar.vue'

const props = defineProps({
  items: { type: Array, required: true },
  legend: { type: String, required: true },
  /** Heading for each checked item count: [{ upTo, text }] ordered by upTo. */
  readings: { type: Array, required: true },
  caveat: { type: String, required: true },
  tone: { type: String, default: 'primary' }
})

const checked = ref([])
const count = computed(() => checked.value.length)
const reading = computed(() => props.readings.find((r) => count.value <= r.upTo) ?? props.readings.at(-1))
</script>

<template>
  <div class="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
    <fieldset>
      <legend class="font-display text-3xl">{{ legend }}</legend>
      <ul class="mt-6 divide-y divide-border border-y border-border">
        <li v-for="item in items" :key="item">
          <label class="flex cursor-pointer items-start gap-4 py-4 hover:bg-muted">
            <input v-model="checked" type="checkbox" :value="item" class="mt-1.5 size-5 shrink-0 accent-primary" />
            <span class="text-lg">{{ item }}</span>
          </label>
        </li>
      </ul>
    </fieldset>
    <div class="lg:sticky lg:top-24 lg:self-start" aria-live="polite">
      <p class="font-display text-8xl leading-none">{{ count }}<span class="text-3xl text-muted-foreground"> / {{ items.length }}</span></p>
      <SegmentedBar class="mt-6" :value="count" :max="items.length" :label="legend" :tone="tone" />
      <p class="mt-6 font-display text-2xl">{{ reading.text }}</p>
      <Text tone="muted" class="mt-4">{{ caveat }}</Text>
      <Button variant="outline" class="mt-6" :disabled="!count" @click="checked = []">Clear</Button>
    </div>
  </div>
</template>
