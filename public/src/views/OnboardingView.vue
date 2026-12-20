<script setup>
import { Badge, Container, Heading, Icon, Text } from '@perfect-design/ui'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { onboarding } from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'
import ScrollStory from '@/components/ui/ScrollStory.vue'

const ramp = Object.entries(onboarding)
  .filter(([key]) => key !== 'id')
  .map(([, value]) => value)

// "Week One: Observe" splits into the week label and the verb.
const split = (title) => {
  const [week, verb = ''] = title.split(':')
  return { week: week.trim(), verb: verb.trim() }
}
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Applying BEAT"
      title="Onboarding"
      :summary="`The ramp runs in three weeks and settles in the first month. ${ramp.length} steps below, in the order a new maker meets them.`"
    />
    <section class="py-20" aria-label="The onboarding ramp">
      <Container size="6xl">
        <ScrollStory :steps="ramp" label="Onboarding ramp">
          <template #stage="{ active }">
            <div>
              <p class="font-mono text-xs uppercase tracking-widest ">{{ split(ramp[active].title).week }}</p>
              <p class="rule-numeral">{{ split(ramp[active].title).verb || ramp[active].title }}</p>
              <div class="mt-8 flex h-2 max-w-sm gap-1">
                <span v-for="(s, i) in ramp" :key="s.title" class="day-seg h-full flex-1" :class="i <= active ? 'bg-primary' : 'bg-border'"></span>
              </div>
            </div>
          </template>
          <template #step="{ step }">
            <div class="max-w-md py-8">
              <Badge variant="outline">{{ split(step.title).week }}</Badge>
              <Heading :level="2" class="mt-4 font-display text-4xl">{{ split(step.title).verb || step.title }}</Heading>
              <ul class="mt-6 space-y-3">
                <li v-for="item in step.items" :key="item" class="flex gap-3 text-foreground/80">
                  <Icon :icon="faCheck" size="sm" class="mt-1.5 shrink-0 text-primary" />
                  <Text>{{ item }}</Text>
                </li>
              </ul>
            </div>
          </template>
        </ScrollStory>
      </Container>
    </section>
  </div>
</template>
