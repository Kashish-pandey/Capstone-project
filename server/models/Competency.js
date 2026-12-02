const mongoose = require('mongoose')

const competencySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    domain: { type: String, required: true, trim: true, index: true },
    description: { type: String, default: '', maxlength: 1500 },
    targetScore: { type: Number, min: 0, max: 100, default: 80 },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Competency', competencySchema)
