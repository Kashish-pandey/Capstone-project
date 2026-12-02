function recommendCourses(competencies, courses, limit = 10) {
  const gaps = competencies
    .map((item) => ({
      ...item,
      gap: Math.max(0, item.targetScore - item.currentScore),
    }))
    .filter((item) => item.gap > 0)
    .sort((a, b) => b.gap - a.gap)
  const prioritized = new Set(gaps.slice(0, 8).map((item) => String(item.name).toLowerCase()))
  return courses
    .map((course) => {
      const matching = (course.competencyNames || []).find((name) => prioritized.has(String(name).toLowerCase()))
      return { ...course, recommended: Boolean(matching), reason: matching ? `Addresses your ${matching} competency gap.` : course.reason || null }
    })
    .sort((a, b) => Number(b.recommended) - Number(a.recommended))
    .slice(0, limit)
}

function calculateGap(currentScore, targetScore) {
  return Math.max(0, Number(targetScore) - Number(currentScore))
}

module.exports = { recommendCourses, calculateGap }
