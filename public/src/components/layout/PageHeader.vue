<script setup>
import { Container, Heading, Text } from '@perfect-design/ui'

defineProps({
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  eyebrow: { type: String, default: '' }
})
</script>

<template>
  <header class="border-b border-border">
    <Container size="6xl" class="pb-14 pt-16 sm:pt-24">
      <p v-if="eyebrow" class="font-mono text-xs uppercase tracking-[.25em] text-primary">{{ eyebrow }}</p>
      <Heading :level="1" class="display-lg mt-4 max-w-4xl">{{ title }}</Heading>
      <Text v-if="summary" size="lg" tone="muted" class="mt-6 max-w-2xl">{{ summary }}</Text>
    </Container>
  </header>
</template>
