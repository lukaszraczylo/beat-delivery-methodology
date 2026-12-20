<script setup>
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Card, CardContent, CardHeader, CardTitle,
  Container, Heading, Icon, SectionHeading, Text
} from '@perfect-design/ui'
import { ceremonies, constraints, decisionRules, framework, priorityBuckets, roles } from '@/data/manifesto'
import { iconFor } from '@/lib/icons'
import LimitsPlayground from '@/components/ui/LimitsPlayground.vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import PageSection from '@/components/layout/PageSection.vue'
import ScrollStory from '@/components/ui/ScrollStory.vue'
import TableCard from '@/components/ui/TableCard.vue'

const nowCap = Number(constraints.find((c) => c.constraint === 'NOW items').limit.match(/\d+/)[0])
const ceremonyRows = ceremonies.map((c) => [c.name, c.duration, c.purpose])
const constraintRows = constraints.map((c) => [c.constraint, c.limit])
</script>

<template>
  <div>
    <PageHeader eyebrow="The Method" title="The Framework" :summary="framework.summary" />

    <section class="border-b border-border" aria-labelledby="roles-h">
      <Container size="6xl" class="py-16 sm:py-24">
        <Heading id="roles-h" :level="2" class="font-display text-5xl">Roles</Heading>
        <Text tone="muted" size="lg" class="mt-3 max-w-xl">A role states what the person decides and what they do not decide.</Text>
        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <Card v-for="role in roles" :key="role.name" class="h-full">
            <CardHeader>
              <Icon :icon="iconFor(role.icon)" size="lg" class="text-primary" />
              <CardTitle class="mt-3 font-display text-3xl font-medium">{{ role.name }}</CardTitle>
            </CardHeader>
            <CardContent><Text tone="muted">{{ role.description }}</Text></CardContent>
          </Card>
        </div>
      </Container>
    </section>

    <PageSection title="Beats and ceremonies" summary="A beat is the planning cycle. These are the meetings inside it.">
      <TableCard :headers="['Ceremony', 'Duration', 'Purpose']" :rows="ceremonyRows" />
    </PageSection>

    <section class="border-t border-border py-14 sm:py-20" aria-labelledby="buckets-h">
      <Container size="6xl">
        <SectionHeading id="buckets-h" eyebrow="Priority buckets" title="Four buckets. The order is the Enabler's; the pull is the maker's." class="mb-12" />
        <ScrollStory :steps="priorityBuckets" label="The four priority buckets">
          <template #stage="{ active }">
            <ul>
              <li v-for="(bucket, index) in priorityBuckets" :key="bucket.name" class="story-word flex items-center justify-between gap-6 border-t border-border py-4">
                <p class="font-display tracking-tight" :class="index === active ? 'text-6xl sm:text-8xl text-primary' : 'text-4xl sm:text-5xl'">{{ bucket.name }}</p>
                <span v-if="bucket.name === 'NOW'" class="flex gap-1.5">
                  <span v-for="n in nowCap" :key="n" class="inline-block h-8 w-5 border-2 border-primary" :class="index === active ? 'bg-primary' : 'bg-transparent'"></span>
                </span>
              </li>
            </ul>
          </template>
          <template #step="{ step }">
            <div class="max-w-md py-8">
              <p class="font-display text-5xl">{{ step.name }}</p>
              <Text tone="muted" size="lg" class="mt-4">{{ step.description }}</Text>
            </div>
          </template>
        </ScrollStory>
      </Container>
    </section>

    <PageSection title="Try the limits" summary="Both caps are BEAT defaults. Add items until a lane is full and read what BEAT says to do.">
      <LimitsPlayground />
    </PageSection>

    <PageSection title="Planning numbers" summary="Every limit below is a BEAT default, not a research finding.">
      <TableCard :headers="['Constraint', 'Limit']" :rows="constraintRows" />
    </PageSection>

    <PageSection title="Decision rules" summary="Every rule states what it applies to, who decides, and what to do when it does not fit.">
      <Accordion type="single" collapsible>
        <AccordionItem v-for="rule in decisionRules" :key="rule.rule" :value="rule.rule">
          <AccordionTrigger class="font-display text-2xl">{{ rule.rule }}</AccordionTrigger>
          <AccordionContent>
            <dl class="grid gap-4 sm:grid-cols-3">
              <div><dt class="font-mono text-xs uppercase tracking-widest text-primary">Applies to</dt><dd class="mt-1 text-foreground/80">{{ rule.appliesTo }}</dd></div>
              <div><dt class="font-mono text-xs uppercase tracking-widest text-primary">Decided by</dt><dd class="mt-1 text-foreground/80">{{ rule.decidedBy }}</dd></div>
              <div><dt class="font-mono text-xs uppercase tracking-widest text-primary">If it does not fit</dt><dd class="mt-1 text-foreground/80">{{ rule.ifItDoesNotFit }}</dd></div>
            </dl>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </PageSection>
  </div>
</template>
