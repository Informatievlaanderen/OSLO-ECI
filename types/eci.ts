import type { AnswerOption } from '~/constants/answer-options'

export type { AnswerOption }

export interface Question {
  id: string
  text: string
}

export interface Principle {
  id: string
  /** Titel zoals gedefinieerd in het ECI conformiteitsraamwerk */
  title: string
  /** Gewicht van het principe, uitgedrukt in procent (som = 100) */
  weight: number
  /** Uitleg die de beoordelaar helpt om de vragen correct te interpreteren */
  explanation: string
  /** Voorbeeld dat toont hoe het principe in de praktijk toegepast wordt */
  example: string
  questions: Question[]
}

export interface ScoreMapping {
  ONVOLLEDIG: number
  GEDEELTELIJK: number
  VOLLEDIG: number
}

export interface PrincipleScore {
  principle: Principle
  /** Behaalde punten (som van de antwoorden) */
  points: number
  /** Maximaal haalbare punten voor dit principe */
  maxPoints: number
  /** Relatieve score ten opzichte van het maximum (0-1) */
  relativeScore: number
  /** Gewogen bijdrage aan de totale conformiteitsscore (0-100) */
  weightedScore: number
  answers: AnswerOption[]
}

export interface AssessmentResult {
  /** Totale conformiteitsscore op 100 */
  totalScore: number
  level: string
  levelKey: 'NIET' | 'ONTOEREIKEND' | 'BASIS' | 'AANBEVOLEN' | 'UITSTEKEND' | 'VOLLEDIG'
  levelDescription: string
  principleScores: PrincipleScore[]
  /** Aantal beantwoorde vragen op het totaal */
  answeredQuestions: number
  totalQuestions: number
}

