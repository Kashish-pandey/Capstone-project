const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const rateLimit = require('express-rate-limit')
const { authenticate } = require('./middleware/auth')
const { notFound, errorHandler } = require('./middleware/errorHandler')
const HttpError = require('./utils/httpError')

const app = express()
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.disable('x-powered-by')
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
    return callback(new HttpError(403, 'cors_origin_denied', 'Origin is not allowed by CORS'))
  },
  credentials: true,
}))
app.use(express.json({ limit: '1mb' }))
app.use((req, res, next) => {
  req.body = req.body || {}
  next()
})
app.use(cookieParser())
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }))

app.get('/health', (req, res) => {
  const mongoose = require('mongoose')
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/users', require('./routes/userRoutes'))
app.use('/api/competencies', require('./routes/competencyRoutes'))
app.use('/api/courses', require('./routes/courseRoutes'))
app.use('/api/learning-pathways', require('./routes/learningPathRoutes'))
app.use('/api/assessments', require('./routes/assessmentRoutes'))
app.use('/api/assistant', require('./routes/assistantRoutes'))
app.use('/api/analytics', require('./routes/analyticsRoutes'))
app.get('/api/profile', authenticate, (req, res) => res.json({ user: require('./utils/serializers').publicUser(req.user) }))
app.use(notFound)
app.use(errorHandler)

module.exports = app
