/**
 * Competency gap is never negative. Used across skill-gap views and tests.
 */
export function calculateGap(targetScore, currentScore) {
  const target = Number(targetScore) || 0
  const current = Number(currentScore) || 0
  return Math.max(0, target - current)
}

export function gapSeverity(gap) {
  if (gap >= 30) return 'high'
  if (gap >= 15) return 'medium'
  if (gap > 0) return 'low'
  return 'met'
}

export function competencyLevel(score) {
  if (score >= 85) return 'Expert'
  if (score >= 70) return 'Proficient'
  if (score >= 50) return 'Developing'
  return 'Foundational'
}

export function averageScore(items, key = 'currentScore') {
  if (!items?.length) return 0
  const total = items.reduce((sum, item) => sum + (Number(item[key]) || 0), 0)
  return Math.round(total / items.length)
}

export function filterCompetencies(items, { query = '', domain = 'all', priority = 'all' } = {}) {
  const q = query.trim().toLowerCase()
  return items.filter((item) => {
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.domain.toLowerCase().includes(q) ||
      (item.description || '').toLowerCase().includes(q)
    const matchesDomain = domain === 'all' || item.domain === domain
    const gap = calculateGap(item.targetScore, item.currentScore)
    const severity = gapSeverity(gap)
    const matchesPriority = priority === 'all' || severity === priority
    return matchesQuery && matchesDomain && matchesPriority
  })
}
