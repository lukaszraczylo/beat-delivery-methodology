<script setup>
import { computed, ref } from 'vue'
import { Badge, Button, Card, CardContent, Heading, Icon, Text } from '@perfect-design/ui'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { beatRecommendations, overallAssessment } from '@/data/assessment'
import { useAssessment } from '@/composables/useAssessment'
import { splitCitations } from '@/lib/citations'
import { iconFor } from '@/lib/icons'
import SegmentedBar from '@/components/ui/SegmentedBar.vue'

const quiz = useAssessment()
const { current, step, questions, answers, complete, total, categories, band, scoring } = quiz
const copied = ref(false)

const isLast = computed(() => step.value === questions.length - 1)
const category = computed(() => categories.value.find((c) => c.id === current.value.category))
const recommendation = (cat) => beatRecommendations[cat.id][cat.level]

const summaryText = computed(() =>
  [
    `BEAT self-assessment: ${total.value} of ${scoring.maxScore} (${band.value?.title}).`,
    ...categories.value.map((c) => `${c.title}: ${c.score} of ${c.max} (${c.level})`),
    'A self-assessment, not a certification.'
  ].join('\n')
)

const copy = async () => {
  try {
    await navigator.clipboard.writeText(summaryText.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2500)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div>
    <!-- Question screen -->
    <div v-if="!complete || step < questions.length - 1 || !complete">
      <div v-if="!complete" aria-live="polite">
        <div class="flex items-center justify-between gap-4">
          <p class="font-mono text-xs uppercase tracking-widest text-primary">
            {{ category.title }} · Question {{ step + 1 }} of {{ questions.length }}
          </p>
        </div>
        <SegmentedBar :value="step + 1" :max="questions.length" label="Progress" class="mt-3 [&_.seg-cell]:!h-1.5" />

        <fieldset class="mt-10">
          <legend class="font-display text-3xl leading-tight tracking-tight sm:text-4xl">{{ current.question }}</legend>
          <div class="mt-8 grid gap-3 sm:grid-cols-2">
            <label
              v-for="option in current.options"
              :key="`${current.id}-${option.value}`"
              class="group relative flex cursor-pointer flex-col gap-1 border border-border p-5 transition-colors has-[:checked]:border-primary has-[:checked]:bg-accent has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring hover:bg-muted"
            >
              <input
                type="radio"
                class="sr-only"
                :name="`q-${current.id}`"
                :value="option.value"
                :checked="answers[current.id] === option.value"
                @change="quiz.answer(option.value)"
              />
              <span class="font-display text-2xl">{{ option.label }}</span>
              <span class="text-muted-foreground">{{ option.description }}</span>
            </label>
          </div>
        </fieldset>

        <div class="mt-10 flex items-center justify-between">
          <Button variant="ghost" :disabled="step === 0" @click="quiz.back">Back</Button>
          <Button v-if="!isLast" :disabled="answers[current.id] === undefined" :icon-end="faArrowRight" @click="quiz.next">Next</Button>
          <Button v-else :disabled="answers[current.id] === undefined" :icon-end="faArrowRight" @click="quiz.next">See result</Button>
        </div>
      </div>
    </div>

    <!-- Result -->
    <div v-if="complete" aria-live="polite">
      <p class="font-mono text-xs uppercase tracking-widest text-primary">Your result</p>
      <p class="mt-2 font-display text-7xl leading-none sm:text-9xl">{{ total }}<span class="text-3xl text-muted-foreground sm:text-5xl"> / {{ scoring.maxScore }}</span></p>
      <Heading :level="2" class="mt-4 font-display text-3xl sm:text-5xl">{{ band.title }}</Heading>
      <Text size="lg" tone="muted" class="mt-3 max-w-2xl">{{ band.description }} {{ band.callToAction }}</Text>

      <div class="mt-10">
        <SegmentedBar :value="total" :min="12" :max="scoring.maxScore" label="Overall score on the 12 to 48 scale" :tone="band.tone" marker />
        <div class="mt-2 flex justify-between font-mono text-xs text-muted-foreground"><span>12</span><span>24</span><span>36</span><span>48</span></div>
        <ul class="mt-4 grid gap-2 text-sm sm:grid-cols-4">
          <li v-for="cut in scoring.bandCuts" :key="cut.title" class="border-t border-border pt-2">
            <span class="font-mono text-muted-foreground">{{ cut.range[0] }}–{{ cut.range[1] }}</span>
            <span class="block">{{ cut.title }}</span>
          </li>
        </ul>
      </div>

      <div class="mt-14 grid gap-8 lg:grid-cols-2">
        <Card v-for="cat in categories" :key="cat.id">
          <CardContent class="pt-6">
            <div class="flex items-center justify-between gap-3">
              <p class="flex items-center gap-2 font-display text-2xl"><Icon :icon="iconFor(cat.icon)" class="text-primary" />{{ cat.title }}</p>
              <Badge variant="outline">{{ cat.level }}</Badge>
            </div>
            <p class="mt-1 font-mono text-sm text-muted-foreground">{{ cat.score }} of {{ cat.max }} points</p>
            <SegmentedBar :value="cat.score" :max="cat.max" :label="cat.title" class="mt-4" />
            <p class="mt-6 font-display text-xl">{{ recommendation(cat).title }}</p>
            <p class="mt-2 text-foreground/80">
              <template v-for="(part, i) in splitCitations(recommendation(cat).description)" :key="i">
                <span v-if="part.text">{{ part.text }}</span>
                <RouterLink v-else to="/reference" class="mx-0.5 font-mono text-xs text-primary underline underline-offset-4">{{ part.cite }}</RouterLink>
              </template>
            </p>
            <ul class="mt-4 space-y-2 text-foreground/80">
              <li v-for="item in recommendation(cat).recommendations" :key="item" class="flex gap-3"><Icon :icon="faArrowRight" size="sm" class="mt-1.5 shrink-0 text-primary" /><span>{{ item }}</span></li>
            </ul>
            <p class="mt-5 border-t border-border pt-4 font-display text-lg italic text-muted-foreground">{{ recommendation(cat).beatPrinciple }}</p>
          </CardContent>
        </Card>
      </div>

      <p class="mt-10 max-w-2xl border-l-2 border-warning pl-4 text-foreground/80">
        <strong>Self-assessment, not certification.</strong> {{ overallAssessment.validity.note }}
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <Button @click="copy">{{ copied ? 'Copied' : 'Copy result' }}</Button>
        <Button variant="outline" @click="quiz.reset">Retake</Button>
      </div>
    </div>
  </div>
</template>
