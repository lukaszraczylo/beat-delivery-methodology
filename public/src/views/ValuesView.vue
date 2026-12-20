<script setup>
import { Card, CardContent, CardHeader, CardTitle, Container, Heading, Icon, Text } from '@perfect-design/ui'
import { iconFor } from '@/lib/icons'
import { coreValues, teamValues } from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Foundations"
      title="Values"
      :summary="`${coreValues.length} core values state what the team prefers. ${teamValues.length} team values state how the team behaves while doing it.`"
    />

    <section class="border-b border-border" aria-labelledby="core-h">
      <Container size="6xl" class="py-16 sm:py-24">
        <Heading id="core-h" :level="2" class="font-display text-3xl">Core values</Heading>
        <Text tone="muted" class="mt-2 max-w-md">A core value names the thing it prefers over the thing it gives up.</Text>
        <ol class="mt-12">
          <li v-for="(value, index) in coreValues" :key="value.valueMore" class="group grid items-baseline gap-4 border-t border-border py-8 sm:grid-cols-[4rem_1fr_auto]">
            <span class="font-mono text-sm text-muted-foreground">0{{ index + 1 }}</span>
            <p class="font-display text-4xl leading-tight tracking-tight sm:text-6xl">
              {{ value.valueMore }}
              <span class="italic text-muted-foreground">over</span>{{ ' ' }}<span class="text-muted-foreground line-through decoration-destructive decoration-2">{{ value.over.toLowerCase() }}</span>
            </p>
            <Icon :icon="iconFor(value.icon)" size="xl" class="hidden text-primary sm:block" />
          </li>
        </ol>
      </Container>
    </section>

    <section aria-labelledby="team-h">
      <Container size="6xl" class="py-16 sm:py-24">
        <Heading id="team-h" :level="2" class="font-display text-3xl">Team values</Heading>
        <Text tone="muted" class="mt-2 max-w-md">Each team value states the behaviour it requires, not an intention.</Text>
        <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card v-for="value in teamValues" :key="value.name" class="h-full">
            <CardHeader>
              <Icon :icon="iconFor(value.icon)" size="lg" class="text-primary" />
              <CardTitle class="mt-3 font-display text-4xl font-medium">{{ value.name }}</CardTitle>
            </CardHeader>
            <CardContent><Text tone="muted">{{ value.description }}</Text></CardContent>
          </Card>
        </div>
      </Container>
    </section>
  </div>
</template>
