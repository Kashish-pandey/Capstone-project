const Course = require('../models/Course')
const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const HttpError = require('../utils/httpError')
const { publicCourse } = require('../utils/serializers')
const { recommendCourses } = require('../services/recommendationService')

const listCourses = asyncHandler(async (req, res) => {
  const [courses, user] = await Promise.all([
    Course.find({ active: true }).populate('competencies', 'name').sort({ title: 1 }),
    User.findById(req.user.id).populate('competencies.competency'),
  ])
  const competencyRecords = user.competencies.map((record) => ({
    name: record.competency.name,
    currentScore: record.currentScore,
    targetScore: record.targetScore,
  }))
  const courseRecords = courses.map((course) => {
    const userProgress = req.user.courseProgress.find((entry) => String(entry.course) === String(course._id))
    const plain = course.toObject()
    plain.competencyNames = course.competencies.map((item) => item.name)
    plain.progress = userProgress ? userProgress.progress : 0
    plain.status = userProgress ? userProgress.status : course.status
    return plain
  })
  res.json(
    recommendCourses(competencyRecords, courseRecords).map((course) => publicCourse(course)),
  )
})

const getCourse = asyncHandler(async (req, res) => {
  const [course, user] = await Promise.all([
    Course.findOne({ slug: req.params.id, active: true }).populate('competencies', 'name'),
    User.findById(req.user.id),
  ])
  if (!course) throw new HttpError(404, 'not_found', 'Course not found')
  const progress = user.courseProgress.find((entry) => String(entry.course) === String(course._id))
  const plain = course.toObject()
  plain.progress = progress ? progress.progress : 0
  plain.status = progress ? progress.status : course.status
  res.json(publicCourse(plain))
})

const updateCourseProgress = asyncHandler(async (req, res) => {
  const progressValue = Number(req.body.progress)
  if (!Number.isFinite(progressValue) || progressValue < 0 || progressValue > 100) {
    throw new HttpError(400, 'invalid_progress', 'Progress must be a number from 0 to 100')
  }
  const [course, user] = await Promise.all([
    Course.findOne({ slug: req.params.id, active: true }),
    User.findById(req.user.id),
  ])
  if (!course) throw new HttpError(404, 'not_found', 'Course not found')
  let item = user.courseProgress.find((entry) => String(entry.course) === String(course._id))
  if (!item) {
    user.courseProgress.push({ course: course._id })
    item = user.courseProgress[user.courseProgress.length - 1]
  }
  item.progress = Math.round(progressValue)
  item.status = item.progress === 100 ? 'completed' : item.progress > 0 ? 'in_progress' : 'available'
  item.updatedAt = new Date()
  await user.save()
  res.json({ courseId: course.slug, progress: item.progress, status: item.status })
})

module.exports = { listCourses, getCourse, updateCourseProgress }
