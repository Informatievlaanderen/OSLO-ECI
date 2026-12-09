import type { ScoreMapping } from '~/types/eci'

/**
 * De mogelijke antwoordwaarden op elke ECI-vraag en de punten die
 * ze opleveren (ONVOLLEDIG = 0, GEDEELTELIJK = 1, VOLLEDIG = 3).
 */

export const ANSWER_OPTIONS = ['ONVOLLEDIG', 'GEDEELTELIJK', 'VOLLEDIG'] as const

export type AnswerOption = (typeof ANSWER_OPTIONS)[number]

export const SCORE_MAPPING: ScoreMapping = {
  ONVOLLEDIG: 0,
  GEDEELTELIJK: 1,
  VOLLEDIG: 3,
}