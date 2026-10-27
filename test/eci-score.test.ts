import { strict as assert } from 'node:assert'
import { calculateResult } from '../utils/eci'
import type { AnswerOption } from '../types/eci'
import { PRINCIPLES } from '../constants/eci-questions'
import { SCORE_MAPPING } from '../constants/answer-options'

const answersFrom = (scores: { points: number; maxPoints: number }[]): Record<string, AnswerOption> => {
  // Converteer een behaald puntenaantal naar een equivalente set antwoorden:
  // vul per principe eerst ALTIJD (3), dan SOMS (1) in, rest NOOIT (0).
  const answers: Record<string, AnswerOption> = {}
  PRINCIPLES.forEach((principle, index) => {
    const { points, maxPoints } = scores[index]
    let remaining = points
    principle.questions.forEach((question) => {
      if (remaining >= SCORE_MAPPING.ALTIJD) {
        answers[question.id] = 'ALTIJD'
        remaining -= SCORE_MAPPING.ALTIJD
      }
      else if (remaining >= SCORE_MAPPING.SOMS) {
        answers[question.id] = 'SOMS'
        remaining -= SCORE_MAPPING.SOMS
      }
      else {
        answers[question.id] = 'NOOIT'
      }
    })
    assert.equal(remaining, 0, `score ${points}/${maxPoints} voor ${principle.id} is niet representeerbaar`)
  })
  return answers
}

// Referentiecases uit het ECI conformiteitsdocument
const cases = [
  {
    name: 'MAGDA Persoon REST',
    scores: [
      { points: 11, maxPoints: 18 },
      { points: 12, maxPoints: 12 },
      { points: 12, maxPoints: 12 },
      { points: 6, maxPoints: 6 },
      { points: 4, maxPoints: 9 },
      { points: 6, maxPoints: 12 },
      { points: 3, maxPoints: 12 },
    ],
    expected: 76.8,
    level: 'Aanbevolen',
  },
  {
    name: 'VKBO Subjectpages',
    scores: [
      { points: 18, maxPoints: 18 },
      { points: 12, maxPoints: 12 },
      { points: 12, maxPoints: 12 },
      { points: 6, maxPoints: 6 },
      { points: 1, maxPoints: 9 },
      { points: 9, maxPoints: 12 },
      { points: 7, maxPoints: 12 },
    ],
    expected: 83.61,
    level: 'Aanbevolen',
  },
  {
    name: 'Geowebdiensten: CAPAKEY REST API',
    scores: [
      { points: 15, maxPoints: 18 },
      { points: 0, maxPoints: 12 },
      { points: 3, maxPoints: 12 },
      { points: 1, maxPoints: 6 },
      { points: 0, maxPoints: 9 },
      { points: 0, maxPoints: 12 },
      { points: 2, maxPoints: 12 },
    ],
    expected: 18.33,
    level: 'Niet-conform',
  },
]

cases.forEach((testCase) => {
  const answers = answersFrom(testCase.scores)
  const result = calculateResult(answers)

  assert.ok(result, `${testCase.name}: resultaat ontbreekt`)
  assert.ok(Math.abs(result.totalScore - testCase.expected) < 0.01, `${testCase.name}: totaal ${result.totalScore} != ${testCase.expected}`)
  assert.equal(result.level, testCase.level, `${testCase.name}: niveau ${result.level} != ${testCase.level}`)
  assert.equal(result.answeredQuestions, result.totalQuestions, `${testCase.name}: alle vragen moeten beantwoord zijn`)
})

// Randgevallen niveaus
const allAnswers = (option: AnswerOption): Record<string, AnswerOption> => {
  const answers: Record<string, AnswerOption> = {}
  PRINCIPLES.forEach((principle) => {
    principle.questions.forEach((question) => {
      answers[question.id] = option
    })
  })
  return answers
}

const minimaal = calculateResult(allAnswers('SOMS'))
assert.ok(minimaal)
assert.equal(minimaal.levelKey, 'MINIMAAL')
assert.ok(minimaal.totalScore >= 30 && minimaal.totalScore < 50, `SOMS-overal moet minimaal zijn, was ${minimaal.totalScore}`)

const volledig = calculateResult(allAnswers('ALTIJD'))
assert.ok(volledig)
assert.equal(volledig.levelKey, 'VOLLEDIG')
assert.equal(volledig.totalScore, 100)

const niet = calculateResult(allAnswers('NOOIT'))
assert.ok(niet)
assert.equal(niet.levelKey, 'NIET')
assert.equal(niet.totalScore, 0)

assert.equal(calculateResult({}), null, 'geen antwoorden => geen resultaat')

console.log('Alle scoretests geslaagd ✓')
console.log(`Gewichtscontrole: som van de wegingen = ${PRINCIPLES.reduce((total, principle) => total + principle.weight, 0)}%`)
console.log(`Totaal aantal vragen: ${PRINCIPLES.reduce((total, principle) => total + principle.questions.length, 0)}`)