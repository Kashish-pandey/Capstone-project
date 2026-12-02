import { describe, expect, it } from 'vitest'
import { calculateGap, filterCompetencies, gapSeverity } from './competency'

describe('calculateGap', () => {
  it('returns the positive difference between target and current', () => {
    expect(calculateGap(80, 48)).toBe(32)
  })

  it('never returns a negative gap', () => {
    expect(calculateGap(70, 90)).toBe(0)
  })
})

describe('gapSeverity', () => {
  it('classifies high, medium, low, and met bands', () => {
    expect(gapSeverity(30)).toBe('high')
    expect(gapSeverity(15)).toBe('medium')
    expect(gapSeverity(5)).toBe('low')
    expect(gapSeverity(0)).toBe('met')
  })
})

describe('filterCompetencies', () => {
  const items = [
    { name: 'Python', domain: 'Technical', description: 'code', currentScore: 40, targetScore: 80 },
    { name: 'Sampling', domain: 'Statistical', description: 'surveys', currentScore: 80, targetScore: 80 },
  ]

  it('filters by search query', () => {
    expect(filterCompetencies(items, { query: 'python' })).toHaveLength(1)
  })

  it('filters by domain and priority', () => {
    expect(filterCompetencies(items, { domain: 'Technical', priority: 'high' })).toHaveLength(1)
    expect(filterCompetencies(items, { priority: 'met' })).toHaveLength(1)
  })
})
