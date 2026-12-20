<script setup>
import { ref } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
  mark: { type: String, default: '' }
})

const active = ref(0)
const paused = ref(false)

const select = (index) => { active.value = index }
const advance = () => { active.value = (active.value + 1) % props.items.length }
</script>

<template>
  <div @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <ul class="flex h-[34rem] flex-col gap-px bg-background/25 sm:h-[26rem] sm:flex-row lg:h-[30rem]">
      <li v-for="(item, index) in items" :key="item.letter"
        class="relative min-h-0 min-w-0 basis-0 overflow-hidden bg-foreground transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none"
        :class="index === active ? 'grow-[5]' : 'grow'">
        <button type="button" :aria-expanded="index === active" :aria-controls="`beat-panel-${item.letter}`"
          class="group relative flex size-full items-center gap-5 overflow-hidden px-4 text-left outline-offset-[-3px] transition-colors duration-500 motion-reduce:transition-none sm:items-stretch sm:gap-8 sm:px-6 sm:py-6"
          :class="index === active ? 'bg-background text-foreground' : 'text-background hover:bg-background/10'"
          @click="select(index)">
          <span class="font-display shrink-0 text-6xl leading-none sm:self-end sm:text-[7rem] lg:text-[10rem]" aria-hidden="true">
            <span class="italic">{{ item.letter }}</span><sup v-if="mark && index === items.length - 1" class="align-top text-2xl sm:text-4xl">{{ mark }}</sup>
          </span>
          <span class="ml-auto font-display text-xl transition-[opacity,visibility] duration-500 sm:absolute sm:right-5 sm:top-6 sm:ml-0 sm:text-3xl sm:[writing-mode:vertical-rl] motion-reduce:transition-none"
            :class="index === active ? 'invisible opacity-0' : 'visible opacity-100'">{{ item.word }}</span>
          <span :id="`beat-panel-${item.letter}`"
            class="flex min-w-0 flex-1 flex-col justify-between max-sm:absolute max-sm:inset-y-4 max-sm:left-24 max-sm:right-4 transition-[opacity,visibility] duration-500 motion-reduce:transition-none sm:py-1"
            :class="index === active ? 'visible opacity-100 delay-300' : 'invisible opacity-0'">
            <span class="font-mono text-xs uppercase tracking-[.3em] text-muted-foreground">0{{ index + 1 }} / 0{{ items.length }}</span>
            <span class="mt-2 block">
              <span class="block font-display text-3xl sm:text-5xl"><span class="sr-only">{{ item.letter }}</span>{{ item.word }}</span>
              <span class="mt-2 block max-w-[34ch] text-base sm:mt-4 sm:text-lg">{{ item.line }}</span>
            </span>
            <span class="mt-3 hidden items-baseline gap-3 border-t border-foreground/30 pt-3 sm:flex">
              <span class="font-display text-5xl">{{ item.figure }}</span>
              <span class="font-mono text-xs uppercase tracking-[.2em] text-muted-foreground">{{ item.unit }}</span>
            </span>
          </span>
          <span v-if="index === active" :key="`tick-${index}`" class="beat-tick absolute inset-x-0 bottom-0 h-1 bg-primary"
            :class="{ 'beat-tick-paused': paused }" aria-hidden="true" @animationend="advance" />
        </button>
      </li>
    </ul>
  </div>
</template>
