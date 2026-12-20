<script setup>
import { Card, CardContent, CardHeader, CardTitle, Container, Heading, Text } from '@perfect-design/ui'
import { antiPatterns, whereItFits } from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'
import ListCard from '@/components/ui/ListCard.vue'

const groups = [
  { key: 'process', title: 'Process anti-patterns' },
  { key: 'people', title: 'People anti-patterns' },
  { key: 'organizational', title: 'Organisational anti-patterns' }
]

const total = groups.reduce((sum, group) => sum + antiPatterns[group.key].length, 0)
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Applying BEAT"
      title="Anti-Patterns"
      summary="What a BEAT team looks like when the method has drifted, and where the method fits at all."
    />

    <section class="border-b border-border py-14" aria-label="Count of anti-patterns">
      <Container size="6xl" class="flex flex-wrap items-end gap-x-10 gap-y-4">
        <p class="font-display text-8xl leading-none sm:text-9xl">{{ total }}</p>
        <p class="max-w-md pb-2 text-lg text-muted-foreground">patterns in {{ groups.length }} groups. Each has a sign you can see and a fix the team owns.</p>
      </Container>
    </section>

    <section v-for="group in groups" :key="group.key" class="border-b border-border py-14 sm:py-20" :aria-labelledby="`${group.key}-h`">
      <Container size="6xl">
        <div class="flex items-baseline justify-between gap-4">
          <Heading :id="`${group.key}-h`" :level="2" class="font-display text-3xl sm:text-5xl">{{ group.title }}</Heading>
          <p class="font-mono text-sm text-muted-foreground">{{ antiPatterns[group.key].length }}</p>
        </div>
        <ol class="mt-10">
          <li v-for="(item, index) in antiPatterns[group.key]" :key="item.pattern" class="grid gap-4 border-t border-border py-6 md:grid-cols-[1fr_1.2fr_1.2fr] md:gap-10">
            <div>
              <p class="font-mono text-xs text-muted-foreground">{{ String(index + 1).padStart(2, '0') }}</p>
              <p class="mt-1 font-display text-3xl leading-tight">{{ item.pattern }}</p>
            </div>
            <div class="border-l-2 border-destructive pl-4">
              <p class="font-mono text-xs uppercase tracking-widest text-muted-foreground">Looks like</p>
              <p class="mt-1 font-display text-xl italic">{{ item.looksLike }}</p>
            </div>
            <div class="border-l-2 border-primary pl-4">
              <p class="font-mono text-xs uppercase tracking-widest text-muted-foreground">Fix</p>
              <p class="mt-1 text-lg text-foreground/90">{{ item.fix }}</p>
            </div>
          </li>
        </ol>
      </Container>
    </section>

    <section class="bg-muted py-16 sm:py-24" aria-labelledby="fit-h">
      <Container size="6xl">
        <Heading id="fit-h" :level="2" class="font-display text-5xl">Where BEAT fits</Heading>
        <Text tone="muted" size="lg" class="mt-3 max-w-2xl">{{ whereItFits.note }}</Text>
        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <ListCard title="Works for" :items="whereItFits.worksFor" />
          <ListCard title="Fits poorly" :items="whereItFits.fitsPoorly" />
          <ListCard title="Can adapt" :items="whereItFits.canAdapt" />
        </div>
      </Container>
    </section>
  </div>
</template>
