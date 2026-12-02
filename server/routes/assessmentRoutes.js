const express = require('express')
const rateLimit = require('express-rate-limit')
const controller = require('../controllers/assessmentController')
const quizController = require('../controllers/quizController')
const { authenticate, authorize } = require('../middleware/auth')
const upload = require('../middleware/upload')

const router = express.Router()
const generationLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false })
router.use(authenticate)
router.get('/', controller.listAssessments)
router.get('/attempts/mine', controller.attemptHistory)
router.post('/quizzes/generate', generationLimiter, upload.single('file'), quizController.generateQuizDraft)
router.post('/quizzes/drafts', quizController.saveQuizDraft)
router.post('/quizzes/publish', authorize('admin'), quizController.publishQuiz)
router.get('/:id/questions', controller.assessmentQuestions)
router.post('/:id/submit', controller.submitAssessment)

module.exports = router
