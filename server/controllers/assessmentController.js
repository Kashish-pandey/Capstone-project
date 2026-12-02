const Assessment = require('../models/Assessment')
const AssessmentAttempt = require('../models/AssessmentAttempt')
const User = require('../models/User')
const Competency = require('../models/Competency')
const { scoreAssessment } = require('../services/scoringService')
const asyncHandler = require('../utils/asyncHandler')
const HttpError = require('../utils/httpError')
const { publicAssessment } = require('../utils/serializers')

const listAssessments = asyncHandler(async (req, res) => {
  const [assessments, attempts] = await Promise.all([
    Assessment.find({ status: 'available' }).sort({ createdAt: 1 }),
    AssessmentAttempt.find({ user: req.user.id }).sort({ completedAt: -1 }).select('assessment score'),
  ])
  const latest = new Map()
  for (const attempt of attempts) {
    if (!latest.has(String(attempt.assessment))) latest.set(String(attempt.assessment), attempt.score)
  }
  res.json(
    assessments.map((assessment) => {
      const result = publicAssessment(assessment)
      const score = latest.get(String(assessment._id))
      if (score !== undefined) {
        result.status = 'completed'
        result.lastScore = score
      }
      return result
    }),
  )
})

const assessmentQuestions = asyncHandler(async (req, res) => {
  const assessment = await Assessment.findOne({ slug: req.params.id, status: 'available' })
  if (!assessment) throw new HttpError(404, 'not_found', 'Assessment not found')
  res.json({
    ...publicAssessment(assessment, { includeQuestions: true }),
    scoringNote: 'Correct answers are withheld until submission.',
  })
})

const submitAssessment = asyncHandler(async (req, res) => {
  const assessment = await Assessment.findOne({ slug: req.params.id, status: 'available' })
  if (!assessment) throw new HttpError(404, 'not_found', 'Assessment not found')
  if (!assessment.allowRetry && await AssessmentAttempt.exists({ user: req.user.id, assessment: assessment._id })) {
    throw new HttpError(409, 'retry_not_allowed', 'This assessment cannot be attempted again')
  }
  const scored = scoreAssessment(assessment, req.body.answers)
  const attempt = await AssessmentAttempt.create({
    user: req.user.id,
    assessment: assessment._id,
    answers: req.body.answers,
    score: scored.percent,
    correct: scored.correct,
    incorrect: scored.incorrect,
    unanswered: scored.unanswered,
    details: scored.details,
  })
  if (assessment.competency) {
    const user = await User.findById(req.user.id)
    let record = user.competencies.find((item) => String(item.competency) === String(assessment.competency))
    const competency = await Competency.findById(assessment.competency)
    if (!record) {
      user.competencies.push({ competency: assessment.competency, targetScore: competency.targetScore })
      record = user.competencies[user.competencies.length - 1]
    }
    record.currentScore = scored.percent
    record.lastAssessed = attempt.completedAt
    record.history.push({ score: scored.percent, source: 'assessment', recordedAt: attempt.completedAt })
    await user.save()
  }
  res.json({
    ...scored,
    assessmentId: assessment.slug,
    title: assessment.title,
    allowRetry: assessment.allowRetry,
    questions: assessment.questions.map((question) => question.toObject()),
    attemptId: String(attempt._id),
    completedAt: attempt.completedAt,
    source: 'server',
  })
})

const attemptHistory = asyncHandler(async (req, res) => {
  const attempts = await AssessmentAttempt.find({ user: req.user.id })
    .populate('assessment', 'slug title')
    .sort({ completedAt: -1 })
    .limit(100)
  res.json(
    attempts.map((attempt) => ({
      id: String(attempt._id),
      assessmentId: attempt.assessment.slug,
      title: attempt.assessment.title,
      score: attempt.score,
      correct: attempt.correct,
      incorrect: attempt.incorrect,
      unanswered: attempt.unanswered,
      completedAt: attempt.completedAt,
    })),
  )
})

module.exports = {
  listAssessments,
  assessmentQuestions,
  submitAssessment,
  attemptHistory,
}
