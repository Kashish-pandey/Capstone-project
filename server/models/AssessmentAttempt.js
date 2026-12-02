const mongoose = require('mongoose')

const assessmentAttemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    assessment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment', required: true, index: true },
    answers: { type: Map, of: Number, default: {} },
    score: { type: Number, min: 0, max: 100, required: true },
    correct: { type: Number, min: 0, required: true },
    incorrect: { type: Number, min: 0, required: true },
    unanswered: { type: Number, min: 0, required: true },
    details: [{ questionId: String, selected: Number, correctIndex: Number, isCorrect: Boolean }],
    completedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
)

assessmentAttemptSchema.index({ user: 1, assessment: 1, completedAt: -1 })
module.exports = mongoose.model('AssessmentAttempt', assessmentAttemptSchema)
