import api from './api'

export const assessmentService = {
  list: (params) => api.get('/assessments', { params }).then(({ data }) => data),
  detail: (assessmentId) => api.get(`/assessments/${encodeURIComponent(assessmentId)}`).then(({ data }) => data),
  submitAttempt: (assessmentId, answers) => api.post(`/assessments/${encodeURIComponent(assessmentId)}/attempts`, { answers }).then(({ data }) => data),
  result: (attemptId) => api.get(`/assessment-attempts/${encodeURIComponent(attemptId)}`).then(({ data }) => data),
}
