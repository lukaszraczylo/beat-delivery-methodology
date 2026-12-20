<script setup>
import { computed } from 'vue'
import { scrollToId } from '@/lib/scroll'
import { Container } from '@perfect-design/ui'
import { ceremonies, constraints, priorityBuckets, roles } from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'

const entries = computed(() =>
  [
    ...roles.map((r) => ({ term: r.name, group: 'Roles', meaning: r.description })),
    ...priorityBuckets.map((b) => ({ term: b.name, group: 'Priority buckets', meaning: b.description })),
    ...ceremonies.map((c) => ({ term: c.name, group: 'Ceremonies', meaning: `${c.purpose}. ${c.duration}.` })),
    ...constraints.map((c) => ({ term: c.constraint, group: 'Limits', meaning: c.limit }))
  ].sort((a, b) => a.term.localeCompare(b.term))
)
const letters = computed(() => [...new Set(entries.value.map((e) => e.term.replace(/^The /, '')[0].toUpperCase()))])
const sortKey = (e) => e.term.replace(/^The /, '')
const forLetter = (letter) => entries.value.filter((e) => sortKey(e)[0].toUpperCase() === letter)
</script>

<template>
  <div>
    <PageHeader eyebrow="Reference" title="Glossary" summary="Every term below comes from the method's own tables. Nothing is defined here that the method does not state." />
    <section class="py-14 sm:py-20" aria-label="Terms">
      <Container size="6xl">
        <nav aria-label="Jump to letter" class="mb-10 flex flex-wrap gap-2">
          <button v-for="letter in letters" :key="letter" type="button" class="inline-flex size-11 items-center justify-center border border-border font-display text-xl hover:bg-muted" :aria-label="`Jump to ${letter}`" @click="scrollToId(`letter-${letter}`)">{{ letter }}</button>
        </nav>
        <div v-for="letter in letters" :id="`letter-${letter}`" :key="letter" class="grid gap-4 border-t border-border py-8 md:grid-cols-[6rem_1fr]">
          <p class="font-display text-6xl leading-none text-primary" aria-hidden="true">{{ letter }}</p>
          <dl class="space-y-8">
            <div v-for="entry in forLetter(letter)" :key="entry.term + entry.group">
              <dt class="flex flex-wrap items-baseline gap-3"><span class="font-display text-3xl">{{ entry.term }}</span><span class="font-mono text-xs uppercase tracking-widest text-muted-foreground">{{ entry.group }}</span></dt>
              <dd class="mt-2 max-w-prose text-foreground/80">{{ entry.meaning }}</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  </div>
</template>
