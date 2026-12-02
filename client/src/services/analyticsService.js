import {
  ADMIN_KPIS,
  COMPETENCY_DISTRIBUTION,
  DEPARTMENT_COMPARISON,
  LEARNER_PROGRESS,
  SKILL_SHORTAGES,
  TRAINING_EFFECTIVENESS,
} from '../data/analytics'
import { ACTIVITIES, DASHBOARD_KPIS } from '../data/activities'
import { api, withDemoFallback } from './api'

export function fetchDashboardKpis() {
  return withDemoFallback(() => api.get('/analytics/learner/kpis'), () => DASHBOARD_KPIS)
}

export function fetchActivities() {
  return withDemoFallback(() => api.get('/analytics/learner/activity'), () => ACTIVITIES)
}

export function fetchLearnerProgress() {
  return withDemoFallback(() => api.get('/analytics/learner/progress'), () => LEARNER_PROGRESS)
}

export function fetchAdminOverview() {
  return withDemoFallback(() => api.get('/analytics/admin/overview'), () => ({
    kpis: ADMIN_KPIS,
    departments: DEPARTMENT_COMPARISON,
    distribution: COMPETENCY_DISTRIBUTION,
    shortages: SKILL_SHORTAGES,
    effectiveness: TRAINING_EFFECTIVENESS,
  }))
}
