const mongoose = require('mongoose')

const courseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    provider: { type: String, required: true, trim: true },
    domain: { type: String, required: true, trim: true, index: true },
    category: { type: String, trim: true, default: '' },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    durationHours: { type: Number, min: 0, max: 10000, required: true },
    description: { type: String, default: '', maxlength: 3000 },
    reason: { type: String, default: '', maxlength: 500 },
    competencies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Competency' }],
    status: { type: String, enum: ['available', 'recommended', 'in_progress', 'completed'], default: 'available' },
    recommended: { type: Boolean, default: false, index: true },
    demo: { type: Boolean, default: false },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
)

courseSchema.index({ title: 'text', description: 'text', category: 'text' })
module.exports = mongoose.model('Course', courseSchema)
