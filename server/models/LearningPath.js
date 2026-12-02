const mongoose = require('mongoose')

const learningPathSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    domain: { type: String, required: true, index: true },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    provider: { type: String, required: true },
    durationHours: { type: Number, min: 0, required: true },
    goal: { type: String, required: true, maxlength: 1500 },
    competencies: [{ type: String, trim: true }],
    prerequisites: [{ type: String, trim: true }],
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
    milestones: [{ id: String, label: String, done: { type: Boolean, default: false } }],
    sequence: [{ id: String, title: String, status: { type: String, default: 'upcoming' } }],
    nextAction: { type: String, default: '' },
    active: { type: Boolean, default: true, index: true },
    demo: { type: Boolean, default: false },
  },
  { timestamps: true },
)

module.exports = mongoose.model('LearningPath', learningPathSchema)
