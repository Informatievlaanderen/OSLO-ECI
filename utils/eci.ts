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
    const maxPoints = principle.questions.length * SCORE_MAPPING.VOLLEDIG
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
    levelDescription = 'De implementatie voldoet aan alle mogelijke afspraken van een datastandaard en is een voorbeeld voor anderen.'
  }
  else if (totalScore >= 90) {
    level = 'Uitstekend'
    levelKey = 'UITSTEKEND'
    levelDescription = 'De implementatie voldoet aan bijna alle mogelijke afspraken van een datastandaard waardoor de afnemers (bijna) alle voordelen van interoperabiliteit kunnen ervaren.'
  }
  else if (totalScore >= 70) {
    level = 'Aanbevolen'
    levelKey = 'AANBEVOLEN'
    levelDescription = 'De implementatie voldoet aan voldoende afspraken van een datastandaard waardoor afnemers al enkele voordelen van interoperabiliteit kunnen ervaren.'
  }
  else if (totalScore >= 50) {
    level = 'Basis'
    levelKey = 'BASIS'
    levelDescription = 'De implementatie voldoet al aan een reeks van basis afspraken van een datastandaard voor het gebruik ervan door afnemers.'
  }
  else if (totalScore >= 30) {
    level = 'Ontoereikend'
    levelKey = 'ONTOEREIKEND'
    levelDescription = 'De implementatie heeft enkele stappen ondernomen om conform te zijn met de afspraken van een datastandaard, maar ontoereikend om bruikbaar te zijn.'
  }
  else {
    level = 'Niet-conform'
    levelKey = 'NIET'
    levelDescription = 'De implementatie volgt de gekozen standaard nauwelijks of niet. Fundamentele semantische of structurele vereisten ontbreken.'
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