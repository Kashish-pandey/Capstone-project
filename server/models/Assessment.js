const mongoose = require('mongoose')

const questionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    text: { type: String, required: true, maxlength: 2000 },
    options: { type: [String], required: true, validate: [(items) => items.length >= 2 && items.length <= 8, 'Questions require 2 to 8 options'] },
    correctIndex: { type: Number, min: 0, required: true },
    explanation: { type: String, default: '', maxlength: 1500 },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  },
  { _id: false },
)

const assessmentSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    title: { type: String, required: true, maxlength: 200 },
    domain: { type: String, required: true, index: true },
    durationMinutes: { type: Number, min: 1, required: true },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    questions: { type: [questionSchema], validate: [(items) => items.length > 0, 'Assessment requires at least one question'] },
    allowRetry: { type: Boolean, default: true },
    status: { type: String, enum: ['available', 'draft', 'archived'], default: 'available', index: true },
    competency: { type: mongoose.Schema.Types.ObjectId, ref: 'Competency' },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Assessment', assessmentSchema)
