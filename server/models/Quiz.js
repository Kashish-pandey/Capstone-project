const mongoose = require('mongoose')

const quizQuestionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    text: { type: String, required: true, maxlength: 2000 },
    options: { type: [String], required: true },
    correctIndex: { type: Number, min: 0, required: true },
    explanation: { type: String, default: '', maxlength: 1500 },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  },
  { _id: false },
)

const quizSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    topic: { type: String, required: true, maxlength: 160 },
    language: { type: String, required: true, maxlength: 40 },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
    sourceFileName: { type: String, default: '' },
    questionType: { type: String, default: 'MCQ' },
    questions: { type: [quizQuestionSchema], required: true },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    publishedAt: Date,
  },
  { timestamps: true },
)

module.exports = mongoose.model('Quiz', quizSchema)
