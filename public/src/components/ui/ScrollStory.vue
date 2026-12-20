<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  steps: { type: Array, required: true },
  label: { type: String, required: true },
  surface: { type: String, default: 'bg-background' },
  stageHeight: { type: String, default: 'h-[38vh]' }
})

const active = ref(0)
const stepEls = ref([])
let observer = null

// The step that crosses the middle band of the viewport becomes the active one.
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = Number(entry.target.dataset.index)
      }
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  )
  stepEls.value.forEach((el) => el && observer.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())

const setStepEl = (el, index) => {
  stepEls.value[index] = el
}
</script>

<template>
  <div class="grid items-start lg:grid-cols-2 lg:gap-16" role="group" :aria-label="label">
    <div
      :class="[surface, stageHeight]"
      class="sticky top-16 z-10 flex items-center overflow-hidden border-b border-border lg:order-2 lg:top-20 lg:h-[calc(100vh-7rem)] lg:overflow-visible lg:border-0"
      aria-hidden="true"
    >
      <div class="w-full"><slot name="stage" :active="active" /></div>
    </div>
    <ol class="list-none lg:order-1">
      <li
        v-for="(step, index) in props.steps"
        :key="index"
        :ref="(el) => setStepEl(el, index)"
        :data-index="index"
        :data-active="active === index"
        class="story-step"
      >
        <div><slot name="step" :step="step" :index="index" :active="active === index" /></div>
      </li>
    </ol>
  </div>
</template>
