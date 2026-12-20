<script setup>
import { computed, reactive } from 'vue'
import { Button } from '@perfect-design/ui'
import { constraints } from '@/data/manifesto'

const capOf = (name) => Number(constraints.find((c) => c.constraint === name)?.limit.match(/\d+/)?.[0])

const lanes = reactive([
  { id: 'now', title: 'NOW bucket', cap: capOf('NOW items'), count: 0, over: 'The plan wins: the deadline moves or the scope shrinks.' },
  { id: 'wip', title: 'One maker\'s work in progress', cap: capOf('WIP per maker'), count: 0, over: 'Finish something before you pull the next item.' }
])

const slots = (lane) => Array.from({ length: lane.cap }, (_, i) => i < lane.count)
const full = (lane) => lane.count >= lane.cap
const add = (lane) => { if (!full(lane)) lane.count += 1 }
const remove = (lane) => { if (lane.count > 0) lane.count -= 1 }
const anyFull = computed(() => lanes.some(full))
</script>

<template>
  <div class="grid gap-10 md:grid-cols-2">
    <div v-for="lane in lanes" :key="lane.id">
      <div class="flex items-baseline justify-between">
        <p class="font-display text-2xl">{{ lane.title }}</p>
        <p class="shrink-0 whitespace-nowrap pl-3 font-mono text-sm text-muted-foreground">{{ lane.count }} of {{ lane.cap }}</p>
      </div>
      <div class="mt-4 flex gap-2" role="img" :aria-label="`${lane.title}: ${lane.count} of ${lane.cap} slots used`">
        <span v-for="(filled, i) in slots(lane)" :key="i" class="slot h-14 flex-1 border-2 border-primary" :class="filled ? 'bg-primary' : 'bg-transparent'" :data-on="filled"></span>
      </div>
      <div class="mt-4 flex gap-3">
        <Button size="sm" :disabled="full(lane)" @click="add(lane)">Add an item</Button>
        <Button size="sm" variant="outline" :disabled="lane.count === 0" @click="remove(lane)">Finish one</Button>
      </div>
      <p class="mt-3 min-h-12 text-foreground/80" aria-live="polite">{{ full(lane) ? `Limit reached. ${lane.over}` : '' }}</p>
    </div>
    <p class="sr-only" aria-live="polite">{{ anyFull ? 'A limit is reached.' : '' }}</p>
  </div>
</template>
