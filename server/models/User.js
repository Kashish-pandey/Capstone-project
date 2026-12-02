const crypto = require('crypto')
const mongoose = require('mongoose')

const historySchema = new mongoose.Schema(
  {
    score: { type: Number, min: 0, max: 100, required: true },
    source: { type: String, enum: ['assessment', 'manual', 'initial'], default: 'initial' },
    recordedAt: { type: Date, default: Date.now },
  },
  { _id: false },
)

const competencyRecordSchema = new mongoose.Schema(
  {
    competency: { type: mongoose.Schema.Types.ObjectId, ref: 'Competency', required: true },
    currentScore: { type: Number, min: 0, max: 100, default: 0 },
    targetScore: { type: Number, min: 0, max: 100, default: 80 },
    history: { type: [historySchema], default: [] },
    lastAssessed: Date,
  },
  { _id: false },
)

const courseProgressSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    status: { type: String, enum: ['available', 'recommended', 'in_progress', 'completed'], default: 'available' },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false },
)

const learningGoalSchema = new mongoose.Schema(
  {
    id: { type: String, default: () => crypto.randomUUID() },
    label: { type: String, required: true },
    target: { type: Number, min: 1, required: true },
    progress: { type: Number, min: 0, default: 0 },
    dueAt: Date,
  },
  { _id: false },
)

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['learner', 'admin'], default: 'learner', required: true },
    department: { type: String, trim: true, maxlength: 160, default: '' },
    designation: { type: String, trim: true, maxlength: 120, default: '' },
    cadre: { type: String, trim: true, maxlength: 120, default: '' },
    active: { type: Boolean, default: true, index: true },
    demoData: { type: Boolean, default: false },
    sessionVersion: { type: Number, default: 0 },
    competencies: { type: [competencyRecordSchema], default: [] },
    courseProgress: { type: [courseProgressSchema], default: [] },
    pathwayProgress: {
      type: [{ pathway: { type: mongoose.Schema.Types.ObjectId, ref: 'LearningPath' }, progress: { type: Number, min: 0, max: 100, default: 0 }, status: { type: String, default: 'not_started' }, updatedAt: { type: Date, default: Date.now } }],
      default: [],
    },
    learningGoals: { type: [learningGoalSchema], default: [] },
    learningMinutes: { type: Number, min: 0, default: 0 },
    passwordResetTokenHash: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
    lastLoginAt: Date,
  },
  { timestamps: true },
)

userSchema.index({ role: 1, department: 1 })

module.exports = mongoose.model('User', userSchema)
