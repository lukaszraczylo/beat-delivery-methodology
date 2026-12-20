<script setup>
import { Button, Container, Heading, Text } from '@perfect-design/ui'
import { ceremonies, constraints, priorityBuckets } from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'
import CopyButton from '@/components/ui/CopyButton.vue'
import RevealBars from '@/components/ui/RevealBars.vue'
import EvidenceLegend from '@/components/ui/EvidenceLegend.vue'

const MINUTES_PER_HOUR = 60

/** Minutes in a duration such as "30 min", "≤25 min" or "≤1 hr". */
const minutesOf = (duration) => {
  const [, amount, unit] = duration.match(/([\d.]+)\s*(min|hr)/) ?? []
  return Number(amount) * (unit === 'hr' ? MINUTES_PER_HOUR : 1)
}

const bars = ceremonies.map((c) => ({ label: c.name, value: minutesOf(c.duration), display: c.duration, evidence: 'default', note: c.purpose }))

const cardText = [
  'BEAT® operating card',
  ...constraints.map((c) => `${c.constraint}: ${c.limit}`),
  ...ceremonies.map((c) => `${c.name}: ${c.duration} (${c.purpose})`)
].join('\n')

const printCard = () => window.print()
</script>

<template>
  <div>
    <PageHeader
      eyebrow="The Method"
      title="Operating Card"
      summary="Every hard limit and every ceremony on one page. Print it, pin it, or copy it into your team wiki."
    />
    <section class="py-14 sm:py-20" aria-labelledby="limits-h">
      <Container size="6xl">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <Heading id="limits-h" :level="2" class="font-display text-3xl sm:text-5xl">The limits</Heading>
          <div class="flex gap-3 print:hidden">
            <CopyButton :text="cardText" label="Copy as text" />
            <Button variant="outline" size="sm" @click="printCard">Print</Button>
          </div>
        </div>
        <dl class="mt-10 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="item in constraints" :key="item.constraint" class="border-b border-r border-border p-6">
            <dt class="font-mono text-xs uppercase tracking-widest text-muted-foreground">{{ item.constraint }}</dt>
            <dd class="mt-3 font-display text-4xl leading-tight">{{ item.limit }}</dd>
          </div>
        </dl>
      </Container>
    </section>

    <section class="border-t border-border py-14 sm:py-20" aria-labelledby="ceremonies-h">
      <Container size="6xl">
        <Heading id="ceremonies-h" :level="2" class="font-display text-3xl sm:text-5xl">The ceremonies, drawn to scale</Heading>
        <Text tone="muted" class="mt-3 max-w-prose">Bar length is the maximum duration in minutes. BEAT defines these four ceremonies.</Text>
        <RevealBars class="mt-10" :items="bars" />
        <EvidenceLegend class="mt-10" />
      </Container>
    </section>

    <section class="border-t border-border py-14 sm:py-20" aria-labelledby="buckets-h">
      <Container size="6xl">
        <Heading id="buckets-h" :level="2" class="font-display text-3xl sm:text-5xl">The four buckets</Heading>
        <ul class="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="bucket in priorityBuckets" :key="bucket.name" class="bg-background p-6">
            <p class="font-mono text-xs uppercase tracking-widest text-primary">{{ bucket.name }}</p>
            <p class="mt-3 text-foreground/80">{{ bucket.description }}</p>
          </li>
        </ul>
      </Container>
    </section>
  </div>
</template>
