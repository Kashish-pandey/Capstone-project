const express = require('express')
const controller = require('../controllers/learningPathController')
const { authenticate } = require('../middleware/auth')

const router = express.Router()
router.use(authenticate)
router.get('/', controller.listPathways)
router.get('/:id', controller.getPathway)
router.put('/:id/progress', controller.updatePathwayProgress)

module.exports = router
