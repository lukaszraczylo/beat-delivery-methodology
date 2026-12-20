<script setup>
import { Button, Container, Heading } from '@perfect-design/ui'
import { ceremonies, constraints, coreValues, incidentProtocol, priorityBuckets, roles } from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'
import CopyButton from '@/components/ui/CopyButton.vue'

const firstSentence = (text) => text.split(/(?<=\.)\s/)[0]
const roleLines = roles.map((r) => ({ name: r.name, line: r.description.split(/(?<=\.)\s/).slice(0, 2).join(' ') }))
const stepName = (step) => step.step.replace(/^\d+\.\s*/, '')
const bucketLine = (b) => firstSentence(b.description)

const sheetText = [
  'BEAT® cheat sheet',
  '',
  'Values',
  ...coreValues.map((v) => `${v.valueMore} over ${v.over.toLowerCase()}`),
  '',
  'Limits',
  ...constraints.map((c) => `${c.constraint}: ${c.limit}`),
  '',
  'Ceremonies',
  ...ceremonies.map((c) => `${c.name}: ${c.duration}, ${c.purpose}`),
  '',
  'Buckets',
  ...priorityBuckets.map((b) => `${b.name}: ${bucketLine(b)}`),
  '',
  'Roles',
  ...roleLines.map((r) => `${r.name}: ${r.line}`),
  '',
  'Incident',
  incidentProtocol.map(stepName).join(' > ')
].join('\n')

const printSheet = () => window.print()
</script>

<template>
  <div>
    <PageHeader class="print:hidden" eyebrow="The Method" title="Cheat Sheet"
      summary="The whole method on one A4 page. Print it, pin it, or copy it as text." />
    <section class="py-10 sm:py-14 print:py-0">
      <Container size="6xl" class="print:max-w-none print:p-0">
        <div class="mb-6 flex flex-wrap gap-3 print:hidden">
          <Button size="sm" @click="printSheet">Print</Button>
          <CopyButton :text="sheetText" label="Copy as text" />
        </div>
        <div class="print-sheet border border-foreground p-5 sm:p-8 print:border-0 print:p-0">
          <header class="flex items-baseline justify-between border-b-2 border-foreground pb-3">
            <p class="font-display text-4xl leading-none sm:text-5xl">BEAT<sup class="text-xl">®</sup></p>
            <p class="max-w-[30ch] text-right font-mono text-xs uppercase tracking-[.2em]">Balanced. Empowered. Async. Teams.</p>
          </header>

          <div class="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 print:grid-cols-2">
            <section aria-labelledby="cs-values">
              <Heading id="cs-values" :level="2" class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">We value more</Heading>
              <ul class="mt-2 divide-y divide-foreground/20">
                <li v-for="v in coreValues" :key="v.valueMore" class="py-1.5">
                  <span class="font-semibold">{{ v.valueMore }}</span>
                  <span class="italic text-muted-foreground print:text-black"> over {{ v.over.toLowerCase() }}</span>
                </li>
              </ul>
            </section>

            <section aria-labelledby="cs-limits">
              <Heading id="cs-limits" :level="2" class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">Hard limits</Heading>
              <dl class="mt-2 divide-y divide-foreground/20">
                <div v-for="c in constraints" :key="c.constraint" class="flex justify-between gap-4 py-1.5">
                  <dt>{{ c.constraint }}</dt>
                  <dd class="text-right font-semibold">{{ c.limit }}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="cs-ceremonies">
              <Heading id="cs-ceremonies" :level="2" class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">Four ceremonies</Heading>
              <dl class="mt-2 divide-y divide-foreground/20">
                <div v-for="c in ceremonies" :key="c.name" class="flex justify-between gap-4 py-1.5">
                  <dt><span class="font-semibold">{{ c.name }}</span><span class="text-muted-foreground print:text-black"> · {{ c.purpose.split(',')[0].split(' — ')[0] }}</span></dt>
                  <dd class="shrink-0 font-semibold">{{ c.duration }}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="cs-buckets">
              <Heading id="cs-buckets" :level="2" class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">Priority buckets</Heading>
              <dl class="mt-2 divide-y divide-foreground/20">
                <div v-for="b in priorityBuckets" :key="b.name" class="py-1.5">
                  <dt class="font-mono text-xs font-semibold tracking-widest">{{ b.name }}</dt>
                  <dd>{{ bucketLine(b) }}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="cs-roles">
              <Heading id="cs-roles" :level="2" class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">Three roles</Heading>
              <dl class="mt-2 divide-y divide-foreground/20">
                <div v-for="r in roleLines" :key="r.name" class="py-1.5">
                  <dt class="font-semibold">{{ r.name }}</dt>
                  <dd>{{ r.line }}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="cs-incident">
              <Heading id="cs-incident" :level="2" class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">When production breaks</Heading>
              <ol class="mt-2 divide-y divide-foreground/20">
                <li v-for="(step, i) in incidentProtocol" :key="step.step" class="flex gap-3 py-1.5">
                  <span class="font-mono text-xs font-semibold">0{{ i + 1 }}</span>
                  <span>{{ stepName(step) }}</span>
                </li>
              </ol>
              <p class="mt-3 text-xs">Only a declared incident suspends the sacred block.</p>
            </section>
          </div>

          <footer class="mt-6 border-t border-foreground pt-2 font-mono text-[0.65rem] uppercase tracking-[.2em] text-muted-foreground print:text-black">
            BEAT® is a registered trademark of Lukasz Raczylo (UK00004310020). Every limit above is a BEAT default, not a research finding.
          </footer>
        </div>
      </Container>
    </section>
  </div>
</template>
