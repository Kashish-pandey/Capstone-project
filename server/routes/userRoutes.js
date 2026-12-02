const express = require('express')
const { listUsers, listLearningGoals, createLearningGoal, updateLearningGoal } = require('../controllers/userController')
const competencyController = require('../controllers/competencyController')
const { authenticate, authorize } = require('../middleware/auth')

const router = express.Router()
router.use(authenticate)
router.get('/me/learning-goals', listLearningGoals)
router.post('/me/learning-goals', createLearningGoal)
router.put('/me/learning-goals/:id', updateLearningGoal)
router.get('/', authorize('admin'), listUsers)
router.put('/:userId/competencies/:id/score', authorize('admin'), competencyController.updateCompetencyScore)

module.exports = router
