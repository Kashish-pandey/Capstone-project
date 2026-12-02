const express = require('express')
const rateLimit = require('express-rate-limit')
const auth = require('../controllers/authController')
const { authenticate } = require('../middleware/auth')

const router = express.Router()
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false })
const resetLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false })

const registerLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false })
router.post('/register', registerLimiter, auth.register)
router.post('/login', loginLimiter, auth.login)
router.post('/forgot-password', resetLimiter, auth.forgotPassword)
router.post('/reset-password', resetLimiter, auth.resetPassword)
router.get('/me', authenticate, auth.currentUser)
router.post('/logout', auth.logout)

module.exports = router
