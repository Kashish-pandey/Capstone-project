const User = require('../models/User')
const Competency = require('../models/Competency')
const LearningPath = require('../models/LearningPath')
const asyncHandler = require('../utils/asyncHandler')
const HttpError = require('../utils/httpError')
const { calculateGap } = require('../services/recommendationService')

async function getCompetencyRecords(userId) {
  const [user, catalog] = await Promise.all([
    User.findById(userId).populate('competencies.competency'),
    Competency.find({ active: true }).sort({ domain: 1, name: 1 }),
  ])
  const byId = new Map((user.competencies || []).map((item) => [String(item.competency?._id || item.competency), item]))
  return catalog.map((competency) => {
    const record = byId.get(String(competency._id))
    return {
      id: competency.slug,
      name: competency.name,
      domain: competency.domain,
      description: competency.description,
      currentScore: record ? record.currentScore : 0,
      targetScore: record ? record.targetScore : competency.targetScore,
      lastAssessed: record && record.lastAssessed ? record.lastAssessed : null,
    }
  })
}

const listCompetencies = asyncHandler(async (req, res) => {
  res.json(await getCompetencyRecords(req.user.id))
})

const radarCompetencies = asyncHandler(async (req, res) => {
  const items = await getCompetencyRecords(req.user.id)
  const groups = [
    { subject: 'Statistical Methods', test: (item) => item.domain === 'Statistical' },
    { subject: 'Programming & Data Analytics', test: (item) => item.domain === 'Technical' && !/AI\/ML/i.test(item.name) },
    { subject: 'Digital Governance', test: (item) => item.domain === 'Digital Governance' },
    { subject: 'AI & Machine Learning', test: (item) => /AI\/ML/i.test(item.name) },
    { subject: 'Communication & Leadership', test: (item) => /Behavioural|Managerial/i.test(item.domain) },
  ]
  res.json(
    groups.map(({ subject, test }) => {
      const matched = items.filter(test)
      const avg = (key) => matched.length ? Math.round(matched.reduce((sum, item) => sum + item[key], 0) / matched.length) : 0
      return { subject, current: avg('currentScore'), target: avg('targetScore') }
    }),
  )
})

const priorityGaps = asyncHandler(async (req, res) => {
  const [items, paths] = await Promise.all([
    getCompetencyRecords(req.user.id),
    LearningPath.find({ active: true }).select('slug competencies'),
  ])
  const result = items
    .map((item) => ({
      id: item.id,
      name: item.name,
      currentScore: item.currentScore,
      targetScore: item.targetScore,
      gap: calculateGap(item.currentScore, item.targetScore),
      pathwayId: paths.find((path) => path.competencies.some((name) => name.toLowerCase() === item.name.toLowerCase()))?.slug || null,
    }))
    .filter((item) => item.gap > 0)
    .sort((a, b) => b.gap - a.gap)
  res.json(result.slice(0, 10))
})

const competencyHistory = asyncHandler(async (req, res) => {
  const items = await getCompetencyRecords(req.user.id)
  const user = await User.findById(req.user.id).populate('competencies.competency')
  const historyBySlug = new Map()
  for (const record of user.competencies) {
    const slug = record.competency && record.competency.slug
    if (slug) historyBySlug.set(slug, record.history)
  }
  res.json(items.map((item) => ({ id: item.id, name: item.name, history: historyBySlug.get(item.id) || [] })))
})

const updateCompetencyScore = asyncHandler(async (req, res) => {
  const score = Number(req.body.score)
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    throw new HttpError(400, 'invalid_score', 'Score must be between 0 and 100')
  }
  const competency = await Competency.findOne({ slug: req.params.id, active: true })
  if (!competency) throw new HttpError(404, 'not_found', 'Competency not found')
  const user = await User.findById(req.params.userId)
  if (!user) throw new HttpError(404, 'not_found', 'User not found')
  let record = user.competencies.find((item) => String(item.competency) === String(competency._id))
  if (!record) {
    user.competencies.push({ competency: competency._id, targetScore: competency.targetScore })
    record = user.competencies[user.competencies.length - 1]
  }
  record.currentScore = score
  record.lastAssessed = new Date()
  record.history.push({ score, source: 'manual' })
  await user.save()
  res.json({ id: competency.slug, currentScore: score, targetScore: record.targetScore, lastAssessed: record.lastAssessed })
})

module.exports = { listCompetencies, radarCompetencies, priorityGaps, competencyHistory, updateCompetencyScore }
