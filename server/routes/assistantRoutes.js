const express = require('express')
const rateLimit = require('express-rate-limit')
const controller = require('../controllers/assistantController')
const { authenticate } = require('../middleware/auth')

const router = express.Router()
const assistantLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false })
router.use(authenticate)
router.get('/conversations', controller.listConversations)
router.get('/conversations/:id', controller.getConversation)
router.post('/messages', assistantLimiter, controller.sendMessage)

module.exports = router
