import { describe, expect, it } from 'vitest'
import { calculateAssessmentScore } from './assessmentScoring'

const questions = [
  { id: 'q1', correctIndex: 1 },
  { id: 'q2', correctIndex: 0 },
  { id: 'q3', correctIndex: 2 },
]

describe('calculateAssessmentScore', () => {
  it('scores selected answers deterministically', () => {
    const result = calculateAssessmentScore(questions, { q1: 1, q2: 1, q3: 2 })
    expect(result.correct).toBe(2)
    expect(result.incorrect).toBe(1)
    expect(result.percent).toBe(67)
    expect(result.unanswered).toBe(0)
  })

  it('counts unanswered questions', () => {
    const result = calculateAssessmentScore(questions, { q1: 1 })
    expect(result.unanswered).toBe(2)
  })
})
