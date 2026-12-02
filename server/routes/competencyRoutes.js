const express = require('express')
const controller = require('../controllers/competencyController')
const { authenticate } = require('../middleware/auth')

const router = express.Router()
router.use(authenticate)
router.get('/', controller.listCompetencies)
router.get('/radar', controller.radarCompetencies)
router.get('/gaps/priority', controller.priorityGaps)
router.get('/history', controller.competencyHistory)

module.exports = router
