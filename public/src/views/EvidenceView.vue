<script setup>
import { Card, CardContent, Container, Heading, StatGrid, Text } from '@perfect-design/ui'
import { constraints } from '@/data/manifesto'
import { references } from '@/data/references'
import { EVIDENCE } from '@/lib/evidence'
import PageHeader from '@/components/layout/PageHeader.vue'
import EvidenceLegend from '@/components/ui/EvidenceLegend.vue'

const byTier = (tier) => references.filter((ref) => ref.evidence === tier)
const stats = [
  { value: String(byTier('research').length), label: EVIDENCE.research.label },
  { value: String(byTier('practice').length), label: EVIDENCE.practice.label },
  { value: String(constraints.length), label: 'BEAT defaults in the constraints table' }
]
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Reference"
      title="Evidence"
      summary="Each number in BEAT is research, a practice report or a BEAT default. This page separates the three, so you can weigh each one."
    />
    <section class="py-14 sm:py-20" aria-label="Evidence overview">
      <Container size="6xl">
        <StatGrid :items="stats" variant="divided" :columns="3" size="lg" />
        <EvidenceLegend class="mt-8" />
      </Container>
    </section>

    <section v-for="tier in ['research', 'practice']" :key="tier" class="border-t border-border py-14 sm:py-20" :aria-labelledby="`${tier}-h`">
      <Container size="6xl">
        <div class="flex items-center gap-4">
          <span class="inline-block h-4 w-12" :class="[EVIDENCE[tier].fill, EVIDENCE[tier].ring]"></span>
          <Heading :id="`${tier}-h`" :level="2" class="font-display text-3xl sm:text-5xl">{{ EVIDENCE[tier].label }}</Heading>
        </div>
        <ul class="mt-10 grid gap-6 md:grid-cols-2">
          <li v-for="ref in byTier(tier)" :id="ref.id" :key="ref.id">
            <Card class="h-full">
              <CardContent class="pt-6">
                <p class="font-mono text-xs uppercase tracking-widest text-primary">{{ ref.id }}</p>
                <p class="mt-3 text-foreground">{{ ref.label }}</p>
                <p class="mt-4 text-foreground/80"><strong>What it measured.</strong> {{ ref.note }}</p>
                <a v-if="ref.url" :href="ref.url" class="mt-4 inline-block text-primary underline underline-offset-4" rel="noopener">Open the source</a>
                <Text v-else tone="muted" class="mt-4">No stable link. See the locator in the Quick Reference.</Text>
              </CardContent>
            </Card>
          </li>
        </ul>
      </Container>
    </section>

    <section class="border-t border-border py-14 sm:py-20" aria-labelledby="default-h">
      <Container size="6xl">
        <div class="flex items-center gap-4">
          <span class="inline-block h-4 w-12" :class="[EVIDENCE.default.fill, EVIDENCE.default.ring]"></span>
          <Heading id="default-h" :level="2" class="font-display text-3xl sm:text-5xl">{{ EVIDENCE.default.label }}s</Heading>
        </div>
        <Text tone="muted" class="mt-3 max-w-prose">These limits are choices BEAT makes. No study sets them. Change one if your team has a reason, and record why.</Text>
        <dl class="mt-10 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="item in constraints" :key="item.constraint" class="border-b border-r border-border p-5">
            <dt class="font-mono text-xs uppercase tracking-widest text-muted-foreground">{{ item.constraint }}</dt>
            <dd class="mt-2 font-display text-2xl">{{ item.limit }}</dd>
          </div>
        </dl>
      </Container>
    </section>
  </div>
</template>
