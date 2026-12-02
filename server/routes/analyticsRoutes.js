const express = require('express')
const controller = require('../controllers/analyticsController')
const { authenticate, authorize } = require('../middleware/auth')

const router = express.Router()
router.use(authenticate)
router.get('/learner/kpis', controller.learnerKpis)
router.get('/learner/activity', controller.learnerActivity)
router.get('/learner/progress', controller.learnerProgress)
router.get('/admin/overview', authorize('admin'), controller.adminOverview)

module.exports = router
