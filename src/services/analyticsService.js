import api from './api'

export const analyticsService = {
  learnerProgress: (params) => api.get('/analytics/learning-progress', { params }).then(({ data }) => data),
  adminOverview: (params) => api.get('/admin/analytics/overview', { params }).then(({ data }) => data),
  reports: (params) => api.get('/admin/reports', { params }).then(({ data }) => data),
}
