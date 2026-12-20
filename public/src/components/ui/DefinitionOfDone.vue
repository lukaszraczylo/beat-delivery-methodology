<script setup>
import { definitionOfDone } from '@/data/manifesto'
import ListCard from '@/components/ui/ListCard.vue'
import DefinitionOfDoneStory from '@/components/ui/DefinitionOfDoneStory.vue'
import CopyButton from '@/components/ui/CopyButton.vue'

defineProps({ story: { type: Boolean, default: false } })

const asChecklist = (title, items) => [title, ...items.map((item) => `- [ ] ${item}`)].join('\n')
const checklist = [
  asChecklist('Definition of done: code work', definitionOfDone.code),
  asChecklist('Definition of done: non-code work', definitionOfDone.nonCode)
].join('\n\n')
</script>

<template>
  <div>
    <DefinitionOfDoneStory v-if="story" />
    <div class="grid gap-6 md:grid-cols-2" :class="{ 'mt-16': story }">
      <ListCard v-if="!story" title="Code work" :items="definitionOfDone.code" />
      <ListCard title="Non-code work" :items="definitionOfDone.nonCode" />
    </div>
    <CopyButton class="mt-6" :text="checklist" label="Copy as checklist" />
  </div>
</template>
