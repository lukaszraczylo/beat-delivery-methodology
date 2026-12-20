<script setup>
import {
  ceremonies,
  constraints,
  coreValues,
  incidentProtocol,
  priorityBuckets,
  roles
} from '@/data/manifesto'
import { references } from '@/data/references'
import { scrollToId } from '@/lib/scroll'
import { Container } from '@perfect-design/ui'
import PageHeader from '@/components/layout/PageHeader.vue'
import PageSection from '@/components/layout/PageSection.vue'
import DefinitionOfDone from '@/components/ui/DefinitionOfDone.vue'
import TableCard from '@/components/ui/TableCard.vue'

const toc = [
  { id: 'core-values', label: 'Core values' },
  { id: 'constraints', label: 'Constraints' },
  { id: 'priority-buckets', label: 'Priority buckets' },
  { id: 'roles', label: 'Roles' },
  { id: 'ceremonies', label: 'Ceremonies' },
  { id: 'definition-of-done', label: 'Definition of done' },
  { id: 'incident-protocol', label: 'Incident protocol' },
  { id: 'references', label: 'References' }
]
const deeper = [
  { to: '/method/cheatsheet', title: 'Cheat Sheet', text: 'Values, limits, ceremonies, roles and incident steps on one A4 page.' },
  { to: '/method/operating-card', title: 'Operating Card', text: 'All limits and ceremonies on one printable page.' },
  { to: '/reference/evidence', title: 'Evidence', text: 'Research, practice reports and BEAT defaults, separated.' },
  { to: '/reference/glossary', title: 'Glossary', text: 'Every term, from the method\'s own tables.' }
]

const valueRows = coreValues.map((value) => [value.valueMore, value.over])
const constraintRows = constraints.map((item) => [item.constraint, item.limit])
const bucketRows = priorityBuckets.map((bucket) => [bucket.name, bucket.description])
const roleRows = roles.map((role) => [role.name, role.description])
const ceremonyRows = ceremonies.map((ceremony) => [ceremony.name, ceremony.duration, ceremony.purpose])
const incidentRows = incidentProtocol.map((step) => [step.step, step.description])
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Reference"
      title="Quick Reference"
      summary="The numbers, roles and templates of the method in one place, with the sources of every figure."
    />

    <section class="border-b border-border py-10" aria-label="On this page">
      <Container size="6xl">
        <nav aria-label="Sections of this page" class="flex flex-wrap gap-2">
          <button v-for="item in toc" :key="item.id" type="button" class="inline-flex min-h-11 items-center border border-border px-4 font-mono text-xs uppercase tracking-widest hover:bg-muted" @click="scrollToId(item.id)">{{ item.label }}</button>
        </nav>
        <ul class="mt-10 grid gap-px bg-border md:grid-cols-3">
          <li v-for="link in deeper" :key="link.to" class="bg-background">
            <RouterLink :to="link.to" class="block h-full p-6 hover:bg-muted">
              <p class="font-display text-3xl">{{ link.title }}</p>
              <p class="mt-2 text-muted-foreground">{{ link.text }}</p>
            </RouterLink>
          </li>
        </ul>
      </Container>
    </section>

    <PageSection id="core-values" :index="1" title="Core values">
      <TableCard :headers="['We value more', 'Over']" :rows="valueRows" />
    </PageSection>

    <PageSection id="constraints" :index="2" title="Constraints" summary="Every limit is a BEAT default, not a research finding.">
      <TableCard :headers="['Constraint', 'Limit']" :rows="constraintRows" />
    </PageSection>

    <PageSection id="priority-buckets" :index="3" title="Priority buckets">
      <TableCard :headers="['Bucket', 'What it holds']" :rows="bucketRows" />
    </PageSection>

    <PageSection id="roles" :index="4" title="Roles">
      <TableCard :headers="['Role', 'What the role does']" :rows="roleRows" />
    </PageSection>

    <PageSection id="ceremonies" :index="5" title="Ceremonies">
      <TableCard :headers="['Ceremony', 'Duration', 'Purpose']" :rows="ceremonyRows" />
    </PageSection>

    <PageSection id="definition-of-done" :index="6" title="Definition of done">
      <DefinitionOfDone />
    </PageSection>

    <PageSection id="incident-protocol" :index="7" title="Incident protocol">
      <TableCard :headers="['Step', 'What happens']" :rows="incidentRows" />
    </PageSection>

    <PageSection id="references" :index="8" title="References" summary="Each inline citation id in the prose resolves to one entry below.">
      <ol class="space-y-6">
        <li v-for="reference in references" :key="reference.id">
          <p class="font-mono text-base text-primary">{{ reference.id }}</p>
          <p class="mt-1 max-w-prose text-base text-foreground/80">{{ reference.label }}</p>
          <p v-if="reference.url" class="mt-1">
            <a
              :href="reference.url"
              class="break-all text-base text-primary underline underline-offset-4"
              rel="noreferrer noopener"
            >
              {{ reference.url }}
            </a>
          </p>
          <p v-else-if="reference.doi" class="mt-1 break-all text-base text-foreground/80">
            DOI {{ reference.doi }}
          </p>
          <p class="mt-1 max-w-prose text-base text-muted-foreground">{{ reference.note }}</p>
        </li>
      </ol>
    </PageSection>
  </div>
</template>
