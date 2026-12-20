<script setup>
import { Container, Heading, Text } from '@perfect-design/ui'
import { agentAntiPatterns, agentCycle, agentPrompt, autonomyLevels, autonomyMatrix, enforcement } from '@/data/agents'
import PageHeader from '@/components/layout/PageHeader.vue'
import PageSection from '@/components/layout/PageSection.vue'
import CopyButton from '@/components/ui/CopyButton.vue'
import ScrollStory from '@/components/ui/ScrollStory.vue'
import TableCard from '@/components/ui/TableCard.vue'

const matrixRows = autonomyMatrix.map((row) => [row.action, autonomyLevels[row.level], row.why])
</script>

<template>
  <div>
    <PageHeader eyebrow="Applying BEAT" title="BEAT for agents"
      summary="When an agent manages your tickets, BEAT still holds: the agent prepares the paperwork of a beat and people keep the decisions. The agent is a tool that a maker or an Enabler uses, not a fourth role. Every rule on this page is a BEAT default that protects focus, review load and decision rights. None is a research finding, and none is in the manifesto: they extend it." />

    <section class="border-b border-border" aria-labelledby="cycle-h">
      <Container size="6xl" class="py-16 sm:py-24">
        <Heading id="cycle-h" :level="2" class="font-display text-4xl sm:text-5xl">One beat, two lanes</Heading>
        <Text tone="muted" class="mt-3 max-w-prose">Scroll through a beat. The agent lane lists what the agent does at each phase. The people lane lists what stays human.</Text>
        <ScrollStory :steps="agentCycle" label="One beat with an agent lane and a people lane" stage-height="h-[64vh]" class="mt-10">
          <template #stage="{ active }">
            <ol class="flex gap-px bg-border" aria-hidden="true">
              <li v-for="(step, index) in agentCycle" :key="step.phase" class="min-w-0 flex-1 px-2 py-3 font-mono text-[0.65rem] uppercase tracking-[.15em] sm:text-xs"
                :class="index === active ? 'bg-foreground text-background' : 'bg-background text-muted-foreground'">{{ step.phase }}</li>
            </ol>
            <div class="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6">
              <div>
                <p class="border-b border-primary pb-1 font-mono text-xs uppercase tracking-[.25em] text-primary">Agent lane</p>
                <ul class="mt-3 space-y-2 sm:space-y-3">
                  <li v-for="line in agentCycle[active].agent" :key="line" class="border-l-2 border-primary pl-2 text-xs leading-snug sm:pl-3 sm:text-base">{{ line }}</li>
                </ul>
              </div>
              <div>
                <p class="border-b border-foreground pb-1 font-mono text-xs uppercase tracking-[.25em]">People lane</p>
                <ul class="mt-3 space-y-2 sm:space-y-3">
                  <li v-for="line in agentCycle[active].human" :key="line" class="border-l-2 border-foreground pl-2 text-xs leading-snug sm:pl-3 sm:text-base">{{ line }}</li>
                </ul>
              </div>
            </div>
          </template>
          <template #step="{ step }">
            <div class="max-w-md py-8">
              <p class="font-mono text-xs uppercase tracking-[.25em] text-primary">{{ step.phase }} · {{ step.duration }}</p>
              <p class="mt-3 font-display text-4xl leading-tight">{{ step.title }}</p>
              <Text tone="muted" size="lg" class="mt-4">{{ step.body }}</Text>
            </div>
          </template>
        </ScrollStory>
      </Container>
    </section>

    <PageSection title="Who decides what" summary="Four levels of autonomy. Each action starts at the level shown. A team widens or narrows a level at Beat Close. Terms: the Enabler sets the order of work, NEXT is the ordered stack of work to pull from, and done-when is the condition that makes a ticket done. Every level is a BEAT default, not a research finding.">
      <TableCard :headers="['Action', 'Default level', 'Why']" :rows="matrixRows" />
    </PageSection>

    <PageSection title="Six ways agents break BEAT" summary="Each pattern is a predicted failure mode. It comes from a rule that BEAT already has. It is not an observed rate.">
      <ol class="border-t border-foreground">
        <li v-for="(item, index) in agentAntiPatterns" :key="item.name" class="grid gap-x-10 gap-y-3 border-b border-border py-8 md:grid-cols-12">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-muted-foreground md:col-span-1 md:pt-2">0{{ index + 1 }}</p>
          <h3 class="font-display text-3xl leading-tight md:col-span-4 md:text-4xl">{{ item.name }}</h3>
          <div class="grid gap-4 md:col-span-7 md:grid-cols-2">
            <p class="border-t-2 border-destructive pt-2"><span class="block font-mono text-xs uppercase tracking-[.2em] text-muted-foreground">Looks like</span>{{ item.looks }}</p>
            <p class="border-t-2 border-primary pt-2"><span class="block font-mono text-xs uppercase tracking-[.2em] text-muted-foreground">Fix</span>{{ item.fix }}</p>
          </div>
        </li>
      </ol>
    </PageSection>

    <PageSection title="Make the tool enforce it" summary="A prompt is advice. An agent can ignore it or be talked out of it by text in a ticket. Set these in the tool you use, whether that is Jira, Linear or GitHub issues.">
      <ol class="border-t border-foreground">
        <li v-for="(item, index) in enforcement" :key="item.title" class="grid gap-x-10 gap-y-2 border-b border-border py-6 md:grid-cols-12">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-muted-foreground md:col-span-1 md:pt-2">0{{ index + 1 }}</p>
          <h3 class="font-display text-2xl md:col-span-4 md:text-3xl">{{ item.title }}</h3>
          <p class="md:col-span-7">{{ item.text }}</p>
        </li>
      </ol>
    </PageSection>

    <PageSection title="Give it to your agent" summary="Paste this into the system prompt or the instruction file of any agent that manages your board. It encodes the rules above. It is advice to the agent, so pair it with the settings in the section above.">
      <div class="flex flex-wrap gap-3">
        <CopyButton :text="agentPrompt" label="Copy the prompt" />
      </div>
      <pre class="mt-6 overflow-x-auto whitespace-pre-wrap border border-border bg-muted p-5 font-mono text-sm leading-relaxed text-foreground" tabindex="0" aria-label="Agent operating prompt">{{ agentPrompt }}</pre>
    </PageSection>
  </div>
</template>
