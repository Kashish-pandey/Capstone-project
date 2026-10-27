import api from './api'

export const learningPathService = {
  list: () => api.get('/learning-paths').then(({ data }) => data),
  detail: (pathId) => api.get(`/learning-paths/${encodeURIComponent(pathId)}`).then(({ data }) => data),
  updateGoal: (goal) => api.put('/learning/goals', goal).then(({ data }) => data),
}
