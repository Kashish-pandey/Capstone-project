const jwt = require('jsonwebtoken')
const User = require('../models/User')
const HttpError = require('../utils/httpError')
const asyncHandler = require('../utils/asyncHandler')

const COOKIE_NAME = 'skillset_token'

function tokenFromRequest(req) {
  const authorization = req.get('authorization') || ''
  if (authorization.startsWith('Bearer ')) return authorization.slice(7)
  return req.cookies && req.cookies[COOKIE_NAME]
}

const authenticate = asyncHandler(async (req, res, next) => {
  const token = tokenFromRequest(req)
  if (!token) throw new HttpError(401, 'unauthorized', 'Authentication is required')
  let payload
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    throw new HttpError(401, 'invalid_token', 'Your session is invalid or has expired')
  }
  const user = await User.findById(payload.sub).select('-passwordHash -passwordResetTokenHash')
  if (!user || !user.active || (payload.ver ?? 0) !== user.sessionVersion) {
    throw new HttpError(401, 'unauthorized', 'This account is unavailable')
  }
  req.user = user
  next()
})

function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new HttpError(403, 'forbidden', 'You do not have permission to perform this action'))
    }
    return next()
  }
}

function issueSession(res, user) {
  const token = jwt.sign({ sub: String(user._id), role: user.role, ver: user.sessionVersion }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '12h',
  })
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === 'true',
    sameSite: 'lax',
    maxAge: 12 * 60 * 60 * 1000,
    path: '/',
  })
}

function clearSession(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === 'true',
    sameSite: 'lax',
    path: '/',
  })
}

module.exports = { authenticate, authorize, issueSession, clearSession, COOKIE_NAME }
