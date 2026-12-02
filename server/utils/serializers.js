function publicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    department: user.department || '',
    designation: user.designation || '',
    cadre: user.cadre || '',
    role: user.role,
    demo: Boolean(user.demoData),
    avatarInitials: user.name
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  }
}

function publicCourse(course) {
  const value = course.toObject ? course.toObject() : course
  return {
    id: value.slug,
    title: value.title,
    provider: value.provider,
    domain: value.domain,
    difficulty: value.difficulty,
    durationHours: value.durationHours,
    description: value.description,
    reason: value.reason || null,
    progress: value.progress || 0,
    status: value.status || 'available',
    recommended: Boolean(value.recommended),
    category: value.category || value.domain,
    demo: Boolean(value.demo),
  }
}

function publicPathway(path) {
  const value = path.toObject ? path.toObject() : path
  return {
    id: value.slug,
    title: value.title,
    domain: value.domain,
    difficulty: value.difficulty,
    provider: value.provider,
    durationHours: value.durationHours,
    goal: value.goal,
    competencies: value.competencies || [],
    prerequisites: value.prerequisites || [],
    progress: value.progress || 0,
    status: value.status || 'not_started',
    nextAction: value.nextAction || '',
    milestones: value.milestones || [],
    sequence: value.sequence || [],
    demo: Boolean(value.demo),
  }
}

function publicAssessment(assessment, options = {}) {
  const value = assessment.toObject ? assessment.toObject() : assessment
  const result = {
    id: value.slug,
    title: value.title,
    domain: value.domain,
    questionsCount: value.questions.length,
    durationMinutes: value.durationMinutes,
    difficulty: value.difficulty,
    status: value.status || 'available',
    allowRetry: value.allowRetry !== false,
  }
  if (options.includeQuestions) {
    result.questions = value.questions.map((question) => {
      const { correctIndex, explanation, ...safeQuestion } = question
      return safeQuestion
    })
  }
  return result
}

module.exports = { publicUser, publicCourse, publicPathway, publicAssessment }
