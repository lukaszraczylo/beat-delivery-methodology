<script setup>
import { Container, Heading, Text } from '@perfect-design/ui'

defineProps({
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  index: { type: Number, default: 0 }
})
</script>

<template>
  <section class="scroll-mt-16 border-b border-border py-16 sm:py-20">
    <Container size="6xl">
      <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16">
        <div class="lg:sticky lg:top-24 lg:self-start">
          <p v-if="index" class="mb-3 font-mono text-xs tracking-widest text-primary">{{ String(index).padStart(2, '0') }}</p>
          <Heading :level="2" size="3xl">{{ title }}</Heading>
          <Text v-if="summary" tone="muted" class="mt-3 max-w-sm">{{ summary }}</Text>
        </div>
        <div><slot /></div>
      </div>
    </Container>
  </section>
</template>
