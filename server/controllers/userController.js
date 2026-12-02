const User = require('../models/User')
const asyncHandler = require('../utils/asyncHandler')
const { publicUser } = require('../utils/serializers')
const HttpError = require('../utils/httpError')
const { requiredString, boundedNumber } = require('../utils/validation')
const crypto = require('crypto')

const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 }).limit(500)
  res.json(
    users.map((user) => ({
      ...publicUser(user),
      status: user.active ? 'active' : 'inactive',
      lastActive: user.lastLoginAt || null,
    })),
  )
})

const listLearningGoals = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('learningGoals')
  res.json(user.learningGoals)
})

const createLearningGoal = asyncHandler(async (req, res) => {
  const label = requiredString(req.body.label, 'Goal label', 160)
  const target = boundedNumber(req.body.target, 'Goal target', 1, 100000)
  let dueAt
  if (req.body.dueAt) {
    dueAt = new Date(req.body.dueAt)
    if (Number.isNaN(dueAt.getTime())) throw new HttpError(400, 'invalid_input', 'Goal due date is invalid')
  }
  const user = await User.findById(req.user.id)
  user.learningGoals.push({ id: crypto.randomUUID(), label, target, progress: 0, dueAt })
  await user.save()
  res.status(201).json(user.learningGoals[user.learningGoals.length - 1])
})

const updateLearningGoal = asyncHandler(async (req, res) => {
  const progress = boundedNumber(req.body.progress, 'Goal progress', 0, 100000)
  const user = await User.findById(req.user.id)
  const goal = user.learningGoals.find((item) => item.id === req.params.id)
  if (!goal) throw new HttpError(404, 'not_found', 'Learning goal not found')
  if (progress > goal.target) throw new HttpError(400, 'invalid_progress', 'Progress cannot exceed the goal target')
  goal.progress = progress
  await user.save()
  res.json(goal)
})

module.exports = { listUsers, listLearningGoals, createLearningGoal, updateLearningGoal }
