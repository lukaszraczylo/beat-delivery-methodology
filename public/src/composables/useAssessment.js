import { computed, reactive, ref } from 'vue'
import { assessmentCategories, assessmentQuestions, overallAssessment } from '@/data/assessment'

const { scoring } = overallAssessment
const BAND_KEYS = Object.keys(overallAssessment).filter((key) => Array.isArray(overallAssessment[key]?.range))
const BAND_TONES = ['destructive', 'warning', 'info', 'success']

/** Level of one category: BEAT's own cuts at 40 and 70 percent of the category maximum. */
export const levelFor = (score, max) => {
  const ratio = score / max
  if (ratio < 0.4) return 'low'
  if (ratio <= 0.7) return 'medium'
  return 'high'
}

/** Overall band for a complete score, with its tone. */
export const bandFor = (score) => {
  const index = scoring.bandCuts.findIndex(({ range: [low, high] }) => score >= low && score <= high)
  if (index === -1) return null
  return { ...overallAssessment[BAND_KEYS[index]], tone: BAND_TONES[index], index }
}

/** Guided self-assessment state: one question at a time, scored from the data file. */
export const useAssessment = () => {
  const answers = reactive({})
  const step = ref(0)

  const questions = assessmentQuestions
  const current = computed(() => questions[step.value])
  const answeredCount = computed(() => questions.filter((q) => answers[q.id] !== undefined).length)
  const complete = computed(() => answeredCount.value === questions.length)
  const total = computed(() => questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0))

  const categories = computed(() =>
    assessmentCategories.map((category) => {
      const own = questions.filter((q) => q.category === category.id)
      const max = own.length * scoring.perQuestionMax
      const score = own.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0)
      return { ...category, score, max, level: levelFor(score, max) }
    })
  )
  const band = computed(() => (complete.value ? bandFor(total.value) : null))

  const answer = (value) => {
    answers[current.value.id] = value
  }
  const next = () => {
    if (step.value < questions.length - 1) step.value += 1
  }
  const back = () => {
    if (step.value > 0) step.value -= 1
  }
  const reset = () => {
    for (const q of questions) delete answers[q.id]
    step.value = 0
  }

  return { answers, step, questions, current, answeredCount, complete, total, categories, band, answer, next, back, reset, scoring }
}
