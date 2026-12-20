<script setup>
import { Icon } from '@perfect-design/ui'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { definitionOfDone } from '@/data/manifesto'
import ScrollStory from '@/components/ui/ScrollStory.vue'

const steps = definitionOfDone.code
</script>

<template>
  <ScrollStory :steps="steps" label="Definition of done for code work, one condition at a time">
    <template #stage="{ active }">
      <p class="font-display text-8xl leading-none sm:text-9xl">{{ active + 1 }}<span class="text-3xl text-muted-foreground sm:text-5xl"> / {{ steps.length }}</span></p>
      <ul class="mt-8 flex gap-2">
        <li v-for="(_, index) in steps" :key="index" class="slot flex h-14 flex-1 items-center justify-center border-2 border-primary" :class="index <= active ? 'bg-primary text-primary-foreground' : 'bg-transparent'" :data-on="index <= active">
          <Icon v-if="index <= active" :icon="faCheck" size="sm" />
        </li>
      </ul>
      <p class="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Conditions met before an item is done</p>
    </template>
    <template #step="{ step, index }">
      <div class="max-w-md py-8">
        <p class="font-mono text-xs uppercase tracking-widest text-primary">Condition {{ index + 1 }}</p>
        <p class="mt-3 font-display text-3xl leading-snug">{{ step }}</p>
      </div>
    </template>
  </ScrollStory>
</template>
