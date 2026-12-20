<script setup>
import { Container, Heading } from '@perfect-design/ui'
import { principles, principleSections } from '@/data/manifesto'
import { splitCitations as parts } from '@/lib/citations'
import PageHeader from '@/components/layout/PageHeader.vue'

const principleCount = Object.values(principles).reduce((total, group) => total + group.length, 0)

</script>

<template>
  <div>
    <PageHeader
      eyebrow="Foundations"
      title="Principles"
      :summary="`${principleCount} principles in ${principleSections.length} groups. Each principle states the rule and the exception it allows.`"
    />

    <section v-for="group in principleSections" :key="group.id" :id="group.id" class="border-b border-border">
      <Container size="6xl" class="py-16 sm:py-24">
        <div class="grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
          <div class="lg:sticky lg:top-24 lg:self-start">
            <p class="font-mono text-xs uppercase tracking-[.25em] text-primary">Principles {{ group.number }}</p>
            <Heading :level="2" class="mt-3 font-display text-5xl sm:text-6xl">{{ group.title }}</Heading>
          </div>
          <ol class="divide-y divide-border border-y border-border">
            <li v-for="principle in principles[group.key]" :key="principle.number" class="grid gap-4 py-10 sm:grid-cols-[7rem_1fr]">
              <span class="font-display text-7xl leading-none text-primary" aria-hidden="true">{{ principle.number }}</span>
              <div>
                <Heading :level="3" class="font-display text-3xl sm:text-4xl">
                  <span class="sr-only">{{ principle.number }}. </span>{{ principle.title }}.
                </Heading>
                <p class="mt-4 max-w-prose text-lg leading-relaxed text-foreground/80">
                  <template v-for="(part, i) in parts(principle.description)" :key="i">
                    <span v-if="part.text">{{ part.text }}</span>
                    <RouterLink v-else to="/reference" class="mx-0.5 font-mono text-xs text-primary underline underline-offset-4">{{ part.cite }}</RouterLink>
                  </template>
                </p>
              </div>
            </li>
          </ol>
        </div>
      </Container>
    </section>
  </div>
</template>
