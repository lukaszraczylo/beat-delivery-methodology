<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  max: { type: Number, required: true },
  min: { type: Number, default: 0 },
  label: { type: String, required: true },
  tone: { type: String, default: 'primary' },
  marker: { type: Boolean, default: false }
})

const TONES = {
  primary: 'bg-primary',
  destructive: 'bg-destructive',
  warning: 'bg-warning',
  info: 'bg-info',
  success: 'bg-success'
}

const cells = computed(() => Array.from({ length: props.max - props.min }, (_, i) => props.min + i + 1))
const fill = computed(() => TONES[props.tone] ?? TONES.primary)
</script>

<template>
  <div role="img" :aria-label="`${label}: ${value} of ${max}`" class="seg-bar flex gap-[3px]">
    <span
      v-for="cell in cells"
      :key="cell"
      class="seg-cell h-7 flex-1 sm:h-9"
      :class="cell <= value ? fill : 'bg-border'"
      :data-on="cell <= value"
      :data-marker="marker && cell === value"
    ></span>
  </div>
</template>
