import type { AnswerOption, AssessmentResult, PrincipleScore } from '../types/eci'
import { PRINCIPLES } from '../constants/eci-questions'
import { SCORE_MAPPING } from '../constants/answer-options'

/** Berekent de conformiteitsscore op basis van de antwoorden op alle vragen. */
export const calculateResult = (answers: Record<string, AnswerOption>): AssessmentResult | null => {
  const answeredQuestions = Object.keys(answers).length
  if (answeredQuestions === 0) {
    return null
  }

  const totalQuestions = PRINCIPLES.reduce((total, principle) => total + principle.questions.length, 0)

  const principleScores: PrincipleScore[] = PRINCIPLES.map((principle) => {
    const principleAnswers = principle.questions.map((question) => answers[question.id])
    const points = principleAnswers.reduce(
      (total, answer) => total + (answer !== undefined ? SCORE_MAPPING[answer] : 0),
      0,
    )
    const maxPoints = principle.questions.length * SCORE_MAPPING.ALTIJD
    const relativeScore = maxPoints > 0 ? points / maxPoints : 0
    // Afronden zoals in het document: elke gewogen bijdrage wordt op 2 decimalen afgerond voor de som
    const weightedScore = round2(relativeScore * principle.weight)
    return {
      principle,
      points,
      maxPoints,
      relativeScore,
      weightedScore,
      answers: principleAnswers,
    }
  })

  const totalScore = round2(principleScores.reduce((total, score) => total + score.weightedScore, 0))

  let level: string
  let levelKey: AssessmentResult['levelKey']
  let levelDescription: string

  if (totalScore >= 100) {
    level = 'Volledig conform'
    levelKey = 'VOLLEDIG'
    levelDescription = 'De implementatie is volledig conform met de datastandaard.'
  }
  else if (totalScore >= 90) {
    level = 'Uitstekend'
    levelKey = 'UITSTEKEND'
    levelDescription = 'De implementatie is quasi volledig conform; enkel kleine verbeterpunten resteren.'
  }
  else if (totalScore >= 70) {
    level = 'Aanbevolen'
    levelKey = 'AANBEVOLEN'
    levelDescription = 'De implementatie is grotendeels conform en wordt aanbevolen voor datadeling.'
  }
  else if (totalScore >= 50) {
    level = 'Basis'
    levelKey = 'BASIS'
    levelDescription = 'De implementatie vertoont een basisconformiteit maar heeft nog werkpunten.'
  }
  else if (totalScore >= 30) {
    level = 'Minimaal'
    levelKey = 'MINIMAAL'
    levelDescription = 'De implementatie is minimaal conform en heeft nog belangrijke werkpunten.'
  }
  else {
    level = 'Niet-conform'
    levelKey = 'NIET'
    levelDescription = 'De implementatie is onvoldoende conform met de datastandaard.'
  }

  return {
    totalScore,
    level,
    levelKey,
    levelDescription,
    principleScores,
    answeredQuestions,
    totalQuestions,
  }
}

const round2 = (value: number): number => Math.round(value * 100) / 100