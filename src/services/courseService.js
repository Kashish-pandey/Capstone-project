import api from './api'

export const courseService = {
  list: (params) => api.get('/courses', { params }).then(({ data }) => data),
  detail: (courseId) => api.get(`/courses/${encodeURIComponent(courseId)}`).then(({ data }) => data),
  recommendations: () => api.get('/learning/recommendations').then(({ data }) => data),
}
