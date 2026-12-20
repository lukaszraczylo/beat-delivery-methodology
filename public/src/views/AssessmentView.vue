<script setup>
import { Container, Tabs, TabsContent, TabsList, TabsTrigger } from '@perfect-design/ui'
import { antiPatterns, whereItFits } from '@/data/manifesto'
import { overallAssessment } from '@/data/assessment'
import PageHeader from '@/components/layout/PageHeader.vue'
import AssessmentWizard from '@/components/ui/AssessmentWizard.vue'
import ChecklistCheck from '@/components/ui/ChecklistCheck.vue'

const driftItems = Object.values(antiPatterns).flat().map((item) => `${item.pattern}: ${item.looksLike}`)
const fitReadings = [
  { upTo: 0, text: 'None of the conditions hold yet. Start with the two you can change first.' },
  { upTo: 1, text: 'One condition holds. Expect friction, and plan the missing ones.' },
  { upTo: 2, text: 'Two conditions hold. A trial is reasonable.' },
  { upTo: 3, text: 'All conditions hold. BEAT has fitted teams like yours.' }
]
const driftReadings = [
  { upTo: 0, text: 'No drift seen.' },
  { upTo: 3, text: 'A few patterns show. Raise them at the next Beat Close.' },
  { upTo: 99, text: 'Many patterns show. Review the method at Beat Close before the next beat.' }
]
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Applying BEAT"
      title="Team Assessment"
      summary="Score what your team does now, not what it intends to do. Three checks: how BEAT-like your practice is, whether BEAT fits your team, and whether a BEAT team has drifted."
    />
    <section class="py-14 sm:py-20" aria-label="Assessments">
      <Container size="6xl">
        <Tabs default-value="assessment">
          <TabsList class="mb-10" aria-label="Choose a check">
            <TabsTrigger value="assessment">Team assessment</TabsTrigger>
            <TabsTrigger value="fit">Fit check</TabsTrigger>
            <TabsTrigger value="drift">Drift check</TabsTrigger>
          </TabsList>
          <TabsContent value="assessment"><AssessmentWizard /></TabsContent>
          <TabsContent value="fit">
            <ChecklistCheck
              legend="Which of these describe your team?"
              :items="whereItFits.worksFor"
              :readings="fitReadings"
              :caveat="`${whereItFits.note} This is an unscored reading aid, not a go or no-go gate.`"
            />
          </TabsContent>
          <TabsContent value="drift">
            <ChecklistCheck
              legend="Which of these do you see on your team now?"
              :items="driftItems"
              :readings="driftReadings"
              tone="warning"
              caveat="Each pattern comes from the Anti-Patterns page, where it has a fix. The count is a prompt for a conversation, not a score."
            />
          </TabsContent>
        </Tabs>
      </Container>
    </section>
    <section class="border-t border-border py-14">
      <Container size="6xl">
        <h2 class="font-display text-3xl">How the score is calculated</h2>
        <p class="mt-4 max-w-prose text-foreground/80">{{ overallAssessment.scoring.categoryThresholds }}</p>
        <p class="mt-4 max-w-prose text-foreground/80">{{ overallAssessment.scoring.derivation }}</p>
      </Container>
    </section>
  </div>
</template>
