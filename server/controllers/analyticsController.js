const User = require('../models/User')
const Course = require('../models/Course')
const Assessment = require('../models/Assessment')
const AssessmentAttempt = require('../models/AssessmentAttempt')
const asyncHandler = require('../utils/asyncHandler')
const { calculateGap } = require('../services/recommendationService')

const learnerKpis = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).populate('competencies.competency')
  const records = user.competencies
  const overallCompetency = records.length
    ? Math.round(records.reduce((sum, item) => sum + item.currentScore, 0) / records.length)
    : 0
  const skillGaps = records.filter((item) => calculateGap(item.currentScore, item.targetScore) > 0).length
  const coursesCompleted = user.courseProgress.filter((item) => item.status === 'completed').length
  res.json({
    overallCompetency,
    overallDelta: 0,
    skillGaps,
    skillGapsDelta: 0,
    coursesCompleted,
    coursesCompletedDelta: 0,
    learningHours: Math.round(user.learningMinutes / 60),
    learningHoursDelta: 0,
  })
})

const learnerActivity = asyncHandler(async (req, res) => {
  const [attempts, user] = await Promise.all([
    AssessmentAttempt.find({ user: req.user.id }).populate('assessment', 'title').sort({ completedAt: -1 }).limit(20),
    User.findById(req.user.id).populate('courseProgress.course', 'title'),
  ])
  const events = attempts.map((attempt) => ({
    id: String(attempt._id),
    title: `${attempt.assessment.title} completed`,
    description: `Score: ${attempt.score}%`,
    date: attempt.completedAt,
    type: 'assessment',
  }))
  for (const progress of user.courseProgress.filter((entry) => entry.progress > 0)) {
    const course = progress.course
    if (course) {
      events.push({
        id: `course-${String(progress.course)}`,
        title: `Learning progress updated: ${course.title}`,
        description: `${progress.progress}% complete`,
        date: progress.updatedAt,
        type: 'course',
      })
    }
  }
  res.json(events.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20))
})

const learnerProgress = asyncHandler(async (req, res) => {
  const [user, attempts] = await Promise.all([
    User.findById(req.user.id).populate('competencies.competency').populate('courseProgress.course', 'title durationHours'),
    AssessmentAttempt.find({ user: req.user.id }).populate('assessment', 'title').sort({ completedAt: 1 }),
  ])
  const courseProgress = user.courseProgress
  const overallPercent = courseProgress.length
    ? Math.round(courseProgress.reduce((sum, entry) => sum + entry.progress, 0) / courseProgress.length)
    : 0
  const improvements = user.competencies
    .filter((record) => record.history.length > 1)
    .map((record) => ({
      name: record.competency.name,
      before: record.history[0].score,
      after: record.history[record.history.length - 1].score,
    }))
  const assessmentPerformance = attempts.map((attempt) => ({
    name: attempt.assessment.title,
    score: attempt.score,
    date: attempt.completedAt,
  }))
  const weeklyHours = []
  const monthlyActivity = []
  const goals = user.learningGoals.map((goal) => ({
    id: goal.id,
    label: goal.label,
    progress: goal.progress,
    target: goal.target,
  }))
  const achievements = []
  if (courseProgress.some((entry) => entry.status === 'completed')) {
    achievements.push({ id: 'course-complete', label: 'Completed a course', earned: true })
  }
  if (attempts.some((attempt) => attempt.score >= 80)) {
    achievements.push({ id: 'assessment-80', label: 'Scored 80% or higher', earned: true })
  }
  res.json({ overallPercent, weeklyHours, monthlyActivity, assessmentPerformance, competencyImprovements: improvements, goals, achievements })
})

const adminOverview = asyncHandler(async (req, res) => {
  const [users, courses, assessments, attempts] = await Promise.all([
    User.find({ role: 'learner', active: true }).populate('competencies.competency'),
    Course.find({ active: true }).select('title provider'),
    Assessment.find({ status: 'available' }).select('title'),
    AssessmentAttempt.find({}).populate('assessment', 'title').populate('user', 'department'),
  ])
  const departmentsMap = new Map()
  const distribution = { 'Below 50': 0, '50–69': 0, '70–84': 0, '85+': 0 }
  const competencyMap = new Map()
  let competenciesTotal = 0
  let competenciesCount = 0
  let completedCount = 0
  for (const user of users) {
    const department = user.department || 'Unspecified'
    const current = departmentsMap.get(department) || { department, learners: 0, competencyTotal: 0, competencyCount: 0, completionTotal: 0, completionCount: 0 }
    current.learners += 1
    for (const record of user.competencies) {
      const score = record.currentScore
      current.competencyTotal += score
      current.competencyCount += 1
      competenciesTotal += score
      competenciesCount += 1
      const band = score < 50 ? 'Below 50' : score < 70 ? '50–69' : score < 85 ? '70–84' : '85+'
      distribution[band] += 1
      const name = record.competency.name
      const gapItem = competencyMap.get(name) || { skill: name, gapTotal: 0, learners: 0 }
      const gap = calculateGap(score, record.targetScore)
      if (gap > 0) {
        gapItem.gapTotal += gap
        gapItem.learners += 1
      }
      competencyMap.set(name, gapItem)
    }
    const total = user.courseProgress.length
    const completed = user.courseProgress.filter((item) => item.status === 'completed').length
    current.completionTotal += total ? (completed / total) * 100 : 0
    current.completionCount += 1
    completedCount += completed
    departmentsMap.set(department, current)
  }
  const departments = [...departmentsMap.values()].map((item) => ({
    department: item.department,
    learners: item.learners,
    competency: item.competencyCount ? Math.round(item.competencyTotal / item.competencyCount) : 0,
    completion: item.completionCount ? Math.round(item.completionTotal / item.completionCount) : 0,
  }))
  const performanceMap = new Map()
  for (const attempt of attempts) {
    const title = attempt.assessment.title
    const item = performanceMap.get(title) || { programme: title, total: 0, count: 0 }
    item.total += attempt.score
    item.count += 1
    performanceMap.set(title, item)
  }
  const assessmentPerformance = [...performanceMap.values()].map((item) => ({
    assessment: item.programme,
    attempts: item.count,
    averageScore: Math.round(item.total / item.count),
  }))
  const activeLearners = users.filter((user) => user.lastLoginAt && Date.now() - new Date(user.lastLoginAt).getTime() < 30 * 86400000).length
  res.json({
    kpis: {
      totalLearners: users.length,
      activeLearners,
      trainingCompletion: users.length ? Math.round((completedCount / Math.max(1, users.reduce((sum, user) => sum + user.courseProgress.length, 0))) * 100) : 0,
      averageCompetency: competenciesCount ? Math.round(competenciesTotal / competenciesCount) : 0,
    },
    departments,
    distribution: Object.entries(distribution).map(([band, count]) => ({ band, count })),
    shortages: [...competencyMap.values()]
      .filter((item) => item.learners)
      .map((item) => ({ skill: item.skill, gapAvg: Math.round(item.gapTotal / item.learners), learners: item.learners }))
      .sort((a, b) => b.gapAvg - a.gapAvg)
      .slice(0, 10),
    effectiveness: [],
    courseParticipation: courses.map((course) => ({
      course: course.title,
      provider: course.provider,
      learners: users.filter((user) => user.courseProgress.some((entry) => String(entry.course) === String(course._id))).length,
    })),
    assessmentPerformance,
    reportGeneratedAt: new Date().toISOString(),
    totalAssessments: assessments.length,
  })
})

module.exports = { learnerKpis, learnerActivity, learnerProgress, adminOverview }
