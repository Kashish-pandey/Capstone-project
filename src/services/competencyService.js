import api from './api'

export const competencyService = {
  list: (params) => api.get('/competencies', { params }).then(({ data }) => data),
  gaps: (params) => api.get('/skill-gaps', { params }).then(({ data }) => data),
  history: (competencyId) => api.get(`/competencies/${encodeURIComponent(competencyId)}/history`).then(({ data }) => data),
}
