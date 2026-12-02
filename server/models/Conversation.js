const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true, maxlength: 6000 },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false },
)

const conversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, maxlength: 160, default: 'Learning conversation' },
    messages: { type: [messageSchema], default: [] },
    lastMessageAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
)

conversationSchema.index({ user: 1, lastMessageAt: -1 })
module.exports = mongoose.model('Conversation', conversationSchema)
