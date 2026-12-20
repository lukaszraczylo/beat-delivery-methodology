<script setup>
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Card, CardContent, CardHeader, CardTitle,
  NumberedSteps, Text
} from '@perfect-design/ui'
import {
  ceremonies, crossTeamDependencies, customerFeedback, incidentProtocol, measurement, onCall,
  practicePolicy, technicalPractices, timeZones
} from '@/data/manifesto'
import PageHeader from '@/components/layout/PageHeader.vue'
import PageSection from '@/components/layout/PageSection.vue'
import DefinitionOfDone from '@/components/ui/DefinitionOfDone.vue'
import TableCard from '@/components/ui/TableCard.vue'

const ceremonyRows = ceremonies.map((c) => [c.name, c.duration, c.purpose])
const incidentSteps = incidentProtocol.map((s) => ({ title: s.step, description: s.description }))
const situations = [onCall, timeZones, crossTeamDependencies, measurement, customerFeedback]
const meta = (s) => [
  ['Applies to', s.appliesTo],
  ['Decided by', s.decidedBy],
  ['If it does not fit', s.ifItDoesNotFit]
]
</script>

<template>
  <div>
    <PageHeader
      eyebrow="The Method"
      title="Practices"
      summary="Meetings, incidents, the definition of done, the optional technical practices, and the situations the method covers."
    />

    <PageSection title="Meetings" summary="The meeting budget applies to every scheduled meeting inside a working week.">
      <TableCard :headers="['Ceremony', 'Duration', 'Purpose']" :rows="ceremonyRows" />
    </PageSection>

    <PageSection title="Incident protocol" summary="An incident suspends the meeting budget and the sacred block until it is stable.">
      <NumberedSteps :steps="incidentSteps" variant="timeline" pad :columns="1" />
    </PageSection>

    <PageSection title="Definition of done" summary="The team owns the definition and records any change to it.">
      <DefinitionOfDone story />
    </PageSection>

    <PageSection title="Technical practices" :summary="practicePolicy.partialAdoption">
      <Accordion type="multiple">
        <AccordionItem v-for="practice in technicalPractices" :key="practice.name" :value="practice.name">
          <AccordionTrigger class="font-display text-2xl">{{ practice.name }}</AccordionTrigger>
          <AccordionContent><Text tone="muted">{{ practice.description }}</Text></AccordionContent>
        </AccordionItem>
      </Accordion>
      <Text tone="muted" class="mt-6 max-w-prose">{{ practicePolicy.scope }} {{ practicePolicy.decidedBy }}</Text>
    </PageSection>

    <PageSection v-for="situation in situations" :key="situation.id" :id="situation.id" :title="situation.title" :summary="situation.summary">
      <Card class="mb-6">
        <CardContent class="grid gap-4 pt-6 sm:grid-cols-3">
          <div v-for="[label, value] in meta(situation)" :key="label">
            <p class="font-mono text-xs uppercase tracking-widest text-primary">{{ label }}</p>
            <p class="mt-1 text-foreground/80">{{ value }}</p>
          </div>
        </CardContent>
      </Card>
      <Accordion type="multiple">
        <AccordionItem v-for="item in situation.items" :key="item.title" :value="item.title">
          <AccordionTrigger class="font-display text-xl">{{ item.title }}</AccordionTrigger>
          <AccordionContent><Text tone="muted">{{ item.detail }}</Text></AccordionContent>
        </AccordionItem>
      </Accordion>
    </PageSection>
  </div>
</template>
