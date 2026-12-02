const LearningPath = require('../models/LearningPath')
const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const HttpError = require('../utils/httpError')
const { publicPathway } = require('../utils/serializers')

const listPathways = asyncHandler(async (req, res) => {
  const [paths, user] = await Promise.all([
    LearningPath.find({ active: true }).populate('courses', 'slug title').sort({ title: 1 }),
    User.findById(req.user.id)
      .populate('competencies.competency')
      .populate('courseProgress.course', 'slug title'),
  ])
  const scoreByName = new Map(
    user.competencies.map((record) => [
      record.competency.name.toLowerCase(),
      { current: record.currentScore, target: record.targetScore },
    ]),
  )
  const result = paths.map((path) => {
    const progress = user.pathwayProgress.find((entry) => String(entry.pathway) === String(path._id))
    const plain = path.toObject()
    if (progress) {
      plain.progress = progress.progress
      plain.status = progress.status
    }
    if (path.courses.length) {
      plain.sequence = path.courses.map((course) => {
        const courseProgress = user.courseProgress.find(
          (entry) => String(entry.course?._id || entry.course) === String(course._id),
        )
        return {
          id: course.slug,
          title: course.title,
          status: courseProgress ? courseProgress.status : 'upcoming',
        }
      })
    }
    const gap = path.competencies.reduce((largest, name) => {
      const score = scoreByName.get(name.toLowerCase())
      return Math.max(largest, score ? Math.max(0, score.target - score.current) : 0)
    }, 0)
    return { data: publicPathway(plain), gap }
  })
  result.sort((a, b) => b.gap - a.gap || a.data.title.localeCompare(b.data.title))
  res.json(result.map((item) => item.data))
})

const getPathway = asyncHandler(async (req, res) => {
  const [path, user] = await Promise.all([
    LearningPath.findOne({ slug: req.params.id, active: true }).populate('courses', 'slug title'),
    User.findById(req.user.id).populate('courseProgress.course', 'slug title'),
  ])
  if (!path) throw new HttpError(404, 'not_found', 'Learning pathway not found')
  const progress = user.pathwayProgress.find((entry) => String(entry.pathway) === String(path._id))
  const plain = path.toObject()
  if (progress) {
    plain.progress = progress.progress
    plain.status = progress.status
  }
  if (path.courses.length) {
    plain.sequence = path.courses.map((course) => {
      const courseProgress = user.courseProgress.find(
        (entry) => String(entry.course?._id || entry.course) === String(course._id),
      )
      return {
        id: course.slug,
        title: course.title,
        status: courseProgress ? courseProgress.status : 'upcoming',
      }
    })
  }
  res.json(publicPathway(plain))
})

const updatePathwayProgress = asyncHandler(async (req, res) => {
  const progressValue = Number(req.body.progress)
  if (!Number.isFinite(progressValue) || progressValue < 0 || progressValue > 100) {
    throw new HttpError(400, 'invalid_progress', 'Progress must be a number from 0 to 100')
  }
  const [path, user] = await Promise.all([
    LearningPath.findOne({ slug: req.params.id, active: true }),
    User.findById(req.user.id),
  ])
  if (!path) throw new HttpError(404, 'not_found', 'Learning pathway not found')
  let progress = user.pathwayProgress.find((entry) => String(entry.pathway) === String(path._id))
  if (!progress) {
    user.pathwayProgress.push({ pathway: path._id })
    progress = user.pathwayProgress[user.pathwayProgress.length - 1]
  }
  progress.progress = Math.round(progressValue)
  progress.status = progress.progress === 100 ? 'completed' : progress.progress > 0 ? 'in_progress' : 'not_started'
  progress.updatedAt = new Date()
  await user.save()
  res.json({ pathwayId: path.slug, progress: progress.progress, status: progress.status })
})

module.exports = { listPathways, getPathway, updatePathwayProgress }
