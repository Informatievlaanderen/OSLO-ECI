import type { AnswerOption, AssessmentResult } from '~/types/eci'
import { PRINCIPLES } from '~/constants/eci-questions'
import { calculateResult } from '~/utils/eci'

export interface AssessmentState {
  answers: Record<string, AnswerOption>
  isComplete: boolean
}

const state = reactive<AssessmentState>({
  answers: {},
  isComplete: false,
})

const setAnswer = (questionId: string, answer: AnswerOption): void => {
  state.answers[questionId] = answer
  state.isComplete = PRINCIPLES.every((principle) => principle.questions.every((question) => question.id in state.answers))
}

const reset = (): void => {
  state.answers = {}
  state.isComplete = false
}

const answeredCount = computed(() => Object.keys(state.answers).length)
const totalQuestions = PRINCIPLES.reduce((total, principle) => total + principle.questions.length, 0)
const answers = computed(() => state.answers)

const result = computed(() => calculateResult(state.answers))

/**
 * Het resultaat voor de rapportage: gegarandeerd niet-null wanneer er
 * minstens één antwoord is. Gebruikt door het resultaat-paneel.
 */
const reportResult = computed<AssessmentResult>(() => {
  const calculated = calculateResult(state.answers)
  return calculated ?? {
    totalScore: 0,
    level: 'Niet-conform',
    levelKey: 'NIET',
    levelDescription: 'De implementatie is onvoldoende conform met de datastandaard.',
    principleScores: [],
    answeredQuestions: 0,
    totalQuestions: 0,
  }
})

export const useAssessment = () => ({
  state: readonly(state),
  answers,
  isComplete: state.isComplete,
  answeredCount,
  totalQuestions,
  result,
  reportResult,
  setAnswer,
  reset,
})