const express = require('express')
const controller = require('../controllers/courseController')
const { authenticate } = require('../middleware/auth')

const router = express.Router()
router.use(authenticate)
router.get('/', controller.listCourses)
router.get('/:id', controller.getCourse)
router.put('/:id/progress', controller.updateCourseProgress)

module.exports = router
