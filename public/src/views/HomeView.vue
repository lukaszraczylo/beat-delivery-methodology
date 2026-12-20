<script setup>
import { RouterLink } from 'vue-router'
import {
  Badge, Button, Card, CardContent, CardHeader, CardTitle, Container, Eyebrow,
  Heading, Icon, Marquee, SectionHeading, Text
} from '@perfect-design/ui'
import { sections } from '@/router'
import { pagesInSection } from '@/router/sections'
import { EVIDENCE } from '@/lib/evidence'
import { splitCitations } from '@/lib/citations'
import EvidenceLegend from '@/components/ui/EvidenceLegend.vue'
import { constraints, coreValues, principles, researchStats, roles, priorityBuckets } from '@/data/manifesto'
import { iconFor, faArrowRight } from '@/lib/icons'
import ScrollStory from '@/components/ui/ScrollStory.vue'
import BeatPanels from '@/components/ui/BeatPanels.vue'

const principleCount = Object.values(principles).reduce((total, group) => total + group.length, 0)
const orderedSections = [...sections].sort((a, b) => a.order - b.order).filter((s) => s.id !== 'start')
const sectionPath = (id) => pagesInSection(id)[0]?.path ?? '/'

const beatPanels = [
  { letter: 'B', word: 'Balanced', line: 'We will cut scope before we cut rest.', figure: '80%', unit: 'of time planned' },
  { letter: 'E', word: 'Empowered', line: 'We will provide goals, not instructions.', figure: '3', unit: 'items per maker, at most' },
  { letter: 'A', word: 'Async', line: 'We will write first, meet only when writing fails.', figure: '2 h', unit: 'of meetings per week, at most' },
  { letter: 'T', word: 'Teams', line: 'We will not interrupt sacred time. We will wait.', figure: '24 h', unit: 'then work proceeds' }
]

const planSteps = [
  { kicker: 'Focus', title: 'Four hours, every working day.', body: 'A maker protects one sacred block and chooses when it falls. Only a declared production incident can suspend it.', figure: '4', unit: 'hours daily', caption: 'Sacred block' },
  { kicker: 'Meetings', title: 'Two hours a week. One hour at most.', body: 'Writing comes first. A meeting is what the team does when writing fails.', figure: '2', unit: 'hours per week', caption: 'Meeting ceiling' },
  { kicker: 'Load', title: 'Plan for 80 percent of the time.', body: 'The rest stays free. Twenty percent of working time goes to exploration, and no maker holds more than three items.', figure: '80', unit: 'percent planned', caption: 'Planning capacity' },
  { kicker: 'Response', title: 'Review in four hours. Proceed after twenty-four.', body: 'Waiting has a limit, so no one blocks a maker with silence.', figure: '24', unit: 'working hours to auto-proceed', caption: 'Auto-proceed' }
]

const doors = [
  { need: 'I lead a team', text: 'Read the framework, then pin the operating card where the team sees it.', go: 'The framework', to: '/method/framework' },
  { need: 'I am joining a team', text: 'Follow the onboarding ramp, week by week.', go: 'Onboarding', to: '/applying/onboarding' },
  { need: 'I want to know where we stand', text: 'Answer the questions and see which practices fit and where the team drifts.', go: 'Assess your team', to: '/applying/assessment' },
  { need: 'Our work is managed by agents', text: 'Run the beat with an agent lane and a people lane, set the limits the tool enforces and copy a ready prompt. These rules extend the manifesto.', go: 'BEAT for agents', to: '/applying/agents' },
  { need: 'I want it on paper', text: 'Values, limits, ceremonies and roles on one A4 page.', go: 'Cheat sheet', to: '/method/cheatsheet' }
]

const nowLimit = Number(constraints.find((c) => c.constraint === 'NOW items').limit.match(/\d+/)[0])

const roleRows = roles.map((role) => {
  const [lead, ...rest] = role.description.split(/(?<=\.)\s/)
  return { name: role.name, lead, rest: rest.join(' ') }
})

const withoutCitation = (text) => text.replace(/\s*\[[^\]]+\]\s*$/, '')
const researchItems = researchStats.map((item) => ({
  value: item.stat,
  label: withoutCitation(item.description),
  description: item.citation
}))

const interruptionBars = [
  { label: 'Resume after an interruption', value: 25, display: '25 min', evidence: 'research', note: 'The time to return to the interrupted task. [mark-2005]' },
  { label: 'A productive work block', value: 52, display: '52 min', evidence: 'practice', note: 'The most productive users tracked by one vendor worked in blocks this long. [desktime-2014]' },
  { label: 'Focused work per day, top performers', value: 223, display: '3 h 43 min', evidence: 'practice', note: 'The same vendor analysis. [desktime-2014]' }
]

const commitments = [
  { icon: 'fa-shield-alt', title: 'Protecting focus', text: 'We will not interrupt sacred time. We will wait.' },
  { icon: 'fa-pen', title: 'Defaulting to async', text: 'We will write first, meet only when writing fails.' },
  { icon: 'fa-handshake', title: 'Trusting makers', text: 'We will provide goals, not instructions.' },
  { icon: 'fa-heart', title: 'Sustaining pace', text: 'We will cut scope before we cut rest.' },
  { icon: 'fa-arrows-rotate', title: 'Improving always', text: 'We will reflect each beat. We will adjust.' }
]
</script>

<template>
  <div>
    <section class="relative overflow-hidden bg-foreground text-background">
      <Container size="7xl" class="pb-10 pt-16 sm:pt-24">
        <p class="font-mono text-xs uppercase tracking-[.3em] text-background/60">The manifesto · {{ coreValues.length }} values · {{ principleCount }} principles</p>
        <h1 class="sr-only">BEAT®</h1>
        <BeatPanels class="mt-8" :items="beatPanels" mark="®" />
        <p class="mt-3 font-mono text-xs text-background/60">Select a letter. Left alone, it steps through on the beat: one panel every 9 seconds. Hover to pause.</p>
        <div class="mt-10 flex flex-wrap gap-3">
          <Button as-child size="lg" variant="secondary"><RouterLink to="/foundations/values">Read the values</RouterLink></Button>
          <Button as-child size="lg" variant="outline" class="border-background/50 bg-transparent text-background hover:bg-background/10"><RouterLink to="/applying/assessment">Assess your team</RouterLink></Button>
        </div>
      </Container>
      <Marquee class="border-t border-background/20 py-4 font-display text-2xl italic text-background/70 [&_*]:!text-current" speed="slow" gap="lg"
        :items="coreValues.map((v) => `${v.valueMore} over ${v.over.toLowerCase()}`)" />
    </section>

    <section class="py-24" aria-labelledby="trades-h">
      <Container size="6xl">
        <SectionHeading id="trades-h" eyebrow="What we value more" title="Six trades, made on purpose." description="Each value names what it prefers and what it gives up. Scroll to watch the trade-offs settle." class="mb-16" />
        <ScrollStory :steps="coreValues" label="The six core values">
          <template #stage="{ active }">
            <ul class="space-y-1">
              <li v-for="(value, index) in coreValues" :key="value.valueMore" class="story-word border-t border-border py-3"
                  :class="index === active ? 'opacity-100' : 'hidden opacity-70 lg:block'" :data-struck="index <= active">
                <p class="font-mono text-xs uppercase tracking-widest">0{{ index + 1 }}</p>
                <p :class="index === active ? 'text-3xl sm:text-5xl' : 'text-lg sm:text-2xl'" class="story-word font-display leading-tight tracking-tight">
                  {{ value.valueMore }}
                  <span class="italic">over</span>
                  <span class="story-over">{{ value.over.toLowerCase() }}</span>
                </p>
              </li>
            </ul>
          </template>
          <template #step="{ step, index }">
            <div class="max-w-md">
              <Icon :icon="iconFor(step.icon)" size="xl" class="text-primary" />
              <Eyebrow class="mt-4 block">Value 0{{ index + 1 }}</Eyebrow>
              <Heading :level="3" size="4xl" class="mt-2">{{ step.valueMore }}</Heading>
              <Text tone="muted" size="lg" class="mt-4">We choose it over {{ step.over.toLowerCase() }}. Where the two collide, the left side wins.</Text>
            </div>
          </template>
        </ScrollStory>
      </Container>
    </section>

    <section class="border-y border-border bg-muted py-24" aria-labelledby="numbers-h">
      <Container size="6xl">
        <SectionHeading id="numbers-h" eyebrow="The planning numbers" title="Limits that protect the work." description="Every limit is a BEAT default chosen by its authors, not a research finding." class="mb-16" />
        <ScrollStory :steps="planSteps" label="The planning numbers" surface="bg-muted">
          <template #stage="{ active }">
            <div class="text-center">
              <p class="font-mono text-xs uppercase tracking-widest text-muted-foreground">{{ planSteps[active].caption }}</p>
              <p class="rule-numeral">{{ planSteps[active].figure }}</p>
              <p class="font-display text-2xl italic text-muted-foreground">{{ planSteps[active].unit }}</p>
              <div class="mx-auto mt-8 flex h-3 max-w-sm gap-1">
                <span v-for="(s, i) in planSteps" :key="s.kicker" class="day-seg h-full flex-1" :class="i === active ? 'bg-primary' : 'bg-border'"></span>
              </div>
            </div>
          </template>
          <template #step="{ step }">
            <div class="max-w-md">
              <Badge variant="outline">{{ step.kicker }}</Badge>
              <Heading :level="3" size="3xl" class="mt-4">{{ step.title }}</Heading>
              <Text tone="muted" size="lg" class="mt-4">{{ step.body }}</Text>
            </div>
          </template>
        </ScrollStory>
      </Container>
    </section>

    <section class="py-24" aria-labelledby="roles-h">
      <Container size="6xl">
        <SectionHeading id="roles-h" eyebrow="Three roles" title="Decide less. Enable more." class="mb-12" />
        <ol class="border-t border-foreground">
          <li v-for="(role, index) in roleRows" :key="role.name" class="grid gap-x-10 gap-y-3 border-b border-border py-8 md:grid-cols-12">
            <p class="font-mono text-xs uppercase tracking-[.25em] text-muted-foreground md:col-span-1 md:pt-3">0{{ index + 1 }}</p>
            <h3 class="font-display text-4xl leading-none md:col-span-4 md:text-6xl">{{ role.name }}</h3>
            <div class="md:col-span-7">
              <p class="font-display text-2xl leading-snug md:text-3xl">{{ role.lead }}</p>
              <p v-if="role.rest" class="mt-3 max-w-prose text-muted-foreground">{{ role.rest }}</p>
            </div>
          </li>
        </ol>
      </Container>
    </section>

    <section class="border-y border-border" aria-labelledby="buckets-h">
      <Container size="6xl" class="py-24">
        <SectionHeading id="buckets-h" eyebrow="Priority buckets" title="NOW, NEXT, LATER, ICEBOX." class="mb-12" />
        <ul>
          <li v-for="bucket in priorityBuckets" :key="bucket.name" class="grid gap-2 border-t border-border py-6 md:grid-cols-[1fr_2fr] md:gap-12">
            <p class="font-display text-5xl tracking-tight sm:text-7xl">{{ bucket.name }}</p>
            <div>
              <Text tone="muted" size="lg">{{ bucket.description }}</Text>
              <div v-if="bucket.name === 'NOW'" class="mt-5 flex items-center gap-3">
                <span class="flex gap-1.5" role="img" :aria-label="`Capacity: at most ${nowLimit} items`">
                  <span v-for="slot in nowLimit" :key="slot" class="size-6 border border-foreground"></span>
                </span>
                <span class="font-mono text-xs uppercase tracking-[.2em] text-muted-foreground">Max {{ nowLimit }}</span>
              </div>
            </div>
          </li>
        </ul>
      </Container>
    </section>

    <section class="py-24" aria-labelledby="cost-h">
      <Container size="6xl">
        <SectionHeading id="cost-h" eyebrow="Why four hours" title="Twenty-five minutes to get back." description="Bars share one scale, in minutes. The fill shows how strong the evidence is." class="mb-10" />
        <ScrollStory :steps="interruptionBars" label="Interruption and focus times, one measure at a time">
          <template #stage="{ active }">
            <ul class="space-y-6">
              <li v-for="(bar, index) in interruptionBars" :key="bar.label">
                <p class="font-mono text-xs uppercase tracking-widest" :class="index === active ? 'text-primary' : 'text-muted-foreground'">{{ bar.display }}</p>
                <div class="mt-2 h-8 bg-border">
                  <div class="bar-fill h-full" :class="[EVIDENCE[bar.evidence].fill, EVIDENCE[bar.evidence].ring, `bar-w-${Math.max(1, Math.round((bar.value / 223) * 100))}`]" :data-in="index <= active"></div>
                </div>
              </li>
            </ul>
          </template>
          <template #step="{ step }">
            <div class="max-w-md py-8">
              <p class="font-display text-5xl leading-none">{{ step.display }}</p>
              <p class="mt-3 font-display text-2xl">{{ step.label }}</p>
              <p class="mt-3 text-foreground/80">
                <template v-for="(part, i) in splitCitations(step.note)" :key="i">
                  <span v-if="part.text">{{ part.text }}</span>
                  <RouterLink v-else to="/reference/evidence" class="mx-0.5 font-mono text-xs text-primary underline underline-offset-4">{{ part.cite }}</RouterLink>
                </template>
              </p>
            </div>
          </template>
        </ScrollStory>
        <EvidenceLegend class="mt-10" />
      </Container>
    </section>

    <section class="py-24" aria-labelledby="research-h">
      <Container size="6xl">
        <SectionHeading id="research-h" eyebrow="What the research says" title="The cost of constant availability." description="Each figure carries the id of the work it comes from. Full entries are on the Quick Reference page." class="mb-12" />
        <dl class="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-5">
          <div v-for="item in researchItems" :key="item.description" class="flex flex-col border-b border-r border-border p-6">
            <dd class="font-display text-4xl leading-none lg:text-3xl xl:text-4xl">{{ item.value }}</dd>
            <dt class="mt-3 font-mono text-xs uppercase tracking-[.2em] text-primary">{{ item.description }}</dt>
            <dd class="mt-3 text-sm text-muted-foreground">{{ item.label }}</dd>
          </div>
        </dl>
      </Container>
    </section>

    <section class="bg-foreground py-24 text-background" aria-labelledby="commit-h">
      <Container size="6xl">
        <SectionHeading id="commit-h" eyebrow="The BEAT Commitment" title="By adopting BEAT, the team commits to five things." class="mb-12 [&_*]:!text-background" />
        <ul class="grid gap-x-12 gap-y-8 md:grid-cols-2">
          <li v-for="item in commitments" :key="item.title" class="flex gap-4 border-t border-background/25 pt-5">
            <Icon :icon="iconFor(item.icon)" size="lg" class="mt-1 shrink-0" />
            <div>
              <p class="font-display text-2xl">{{ item.title }}</p>
              <p class="mt-1 text-background/75">{{ item.text }}</p>
            </div>
          </li>
        </ul>
      </Container>
    </section>

    <section class="border-y border-border py-24" aria-labelledby="start-h">
      <Container size="6xl">
        <SectionHeading id="start-h" eyebrow="Start here" title="Pick the door that fits your day." class="mb-8" />
        <ul>
          <li v-for="door in doors" :key="door.to" class="border-t border-border last:border-b">
            <RouterLink :to="door.to" class="group grid gap-1 py-6 md:grid-cols-[1fr_2fr_auto] md:items-baseline md:gap-10">
              <span class="font-display text-3xl sm:text-4xl">{{ door.need }}</span>
              <span class="text-muted-foreground">{{ door.text }}</span>
              <span class="flex items-center gap-2 font-mono text-xs uppercase tracking-[.2em] text-primary group-hover:underline">{{ door.go }} <Icon :icon="faArrowRight" /></span>
            </RouterLink>
          </li>
        </ul>
      </Container>
    </section>

    <section class="py-24" aria-labelledby="next-h">
      <Container size="6xl">
        <SectionHeading id="next-h" eyebrow="Where to go next" title="Read it in order." class="mb-8" />
        <ol>
          <li v-for="(section, i) in orderedSections" :key="section.id" class="border-t border-border last:border-b">
            <RouterLink :to="sectionPath(section.id)" class="group flex items-baseline gap-6 py-6">
              <span class="font-mono text-sm text-muted-foreground">0{{ i + 1 }}</span>
              <span class="font-display text-4xl tracking-tight group-hover:italic sm:text-6xl">{{ section.label }}</span>
              <Icon :icon="faArrowRight" class="ml-auto text-primary transition-transform group-hover:translate-x-2" />
            </RouterLink>
          </li>
        </ol>
      </Container>
    </section>
  </div>
</template>
