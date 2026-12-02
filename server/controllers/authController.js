const crypto = require('crypto')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const nodemailer = require('nodemailer')
const User = require('../models/User')
const Competency = require('../models/Competency')
const HttpError = require('../utils/httpError')
const asyncHandler = require('../utils/asyncHandler')
const { requiredString, emailAddress } = require('../utils/validation')
const { publicUser } = require('../utils/serializers')
const { issueSession, clearSession, COOKIE_NAME } = require('../middleware/auth')

function resetTransport() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_FROM) return null
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
  })
}

const register = asyncHandler(async (req, res) => {
  const name = requiredString(req.body.name, 'Name', 120)
  const email = emailAddress(req.body.email)
  const password = requiredString(req.body.password, 'Password', 128)
  const department = req.body.department ? requiredString(req.body.department, 'Department', 160) : ''
  if (password.length < 8) throw new HttpError(400, 'weak_password', 'Password must be at least 8 characters')
  if (await User.exists({ email })) throw new HttpError(409, 'email_in_use', 'An account with this email already exists')
  const competencies = await Competency.find({ active: true }).select('_id targetScore')
  const passwordHash = await bcrypt.hash(password, 12)
  const user = await User.create({
    name,
    email,
    passwordHash,
    department,
    role: 'learner',
    competencies: competencies.map((item) => ({
      competency: item._id,
      targetScore: item.targetScore,
      currentScore: 0,
      history: [],
    })),
  })
  res.status(201).json({ user: publicUser(user) })
})

const login = asyncHandler(async (req, res) => {
  const email = emailAddress(req.body.email)
  const password = requiredString(req.body.password, 'Password', 128)
  const user = await User.findOne({ email }).select('+passwordHash')
  if (!user || !user.active || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, 'invalid_credentials', 'Email or password is incorrect')
  }
  user.lastLoginAt = new Date()
  await user.save()
  issueSession(res, user)
  res.json({ user: publicUser(user) })
})

const currentUser = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user) })
})

const logout = asyncHandler(async (req, res) => {
  const token = req.cookies && req.cookies[COOKIE_NAME]
  let payload = null
  if (token) {
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET, { ignoreExpiration: true })
    } catch {
      payload = null
    }
  }
  try {
    if (payload && payload.sub) {
      await User.updateOne({ _id: payload.sub, sessionVersion: payload.ver ?? 0 }, { $inc: { sessionVersion: 1 } })
    }
  } finally {
    clearSession(res)
  }
  res.json({ message: 'Signed out' })
})

const forgotPassword = asyncHandler(async (req, res) => {
  const email = emailAddress(req.body.email)
  const transporter = resetTransport()
  if (process.env.NODE_ENV === 'production' && !transporter) {
    throw new HttpError(503, 'reset_unavailable', 'Password reset delivery is not configured')
  }
  const user = await User.findOne({ email })
  const response = { message: 'If an account exists, password reset instructions will be sent.' }
  if (!user || !user.active) return res.json(response)

  const token = crypto.randomBytes(32).toString('hex')
  user.passwordResetTokenHash = crypto.createHash('sha256').update(token).digest('hex')
  user.passwordResetExpires = new Date(Date.now() + 30 * 60 * 1000)
  await user.save()

  if (transporter) {
    const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password?token=${encodeURIComponent(token)}`
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: user.email,
      subject: 'Reset your SkillSet AI password',
      text: `Use this link within 30 minutes to reset your password: ${resetUrl}`,
    })
  } else if (process.env.NODE_ENV !== 'production') {
    response.resetToken = token
  }
  res.json(response)
})

const resetPassword = asyncHandler(async (req, res) => {
  const token = requiredString(req.body.token, 'Reset token', 200)
  const password = requiredString(req.body.password, 'Password', 128)
  if (password.length < 8) throw new HttpError(400, 'weak_password', 'Password must be at least 8 characters')
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex')
  const user = await User.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpires: { $gt: new Date() },
  }).select('+passwordResetTokenHash +passwordResetExpires')
  if (!user) throw new HttpError(400, 'invalid_reset_token', 'The reset link is invalid or has expired')
  user.passwordHash = await bcrypt.hash(password, 12)
  user.passwordResetTokenHash = undefined
  user.passwordResetExpires = undefined
  user.sessionVersion += 1
  await user.save()
  clearSession(res)
  res.json({ message: 'Password has been reset. Sign in with your new password.' })
})

module.exports = { register, login, currentUser, logout, forgotPassword, resetPassword }
