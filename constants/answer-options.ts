import type { ScoreMapping } from '~/types/eci'

/**
 * De mogelijke antwoordwaarden op elke ECI-vraag en de punten die
 * ze opleveren (NOOIT = 0, SOMS = 1, ALTIJD = 3).
 */

export const ANSWER_OPTIONS = ['NOOIT', 'SOMS', 'ALTIJD'] as const

export type AnswerOption = (typeof ANSWER_OPTIONS)[number]

export const SCORE_MAPPING: ScoreMapping = {
  NOOIT: 0,
  SOMS: 1,
  ALTIJD: 3,
}