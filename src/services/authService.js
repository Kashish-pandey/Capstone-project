import api from './api'

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials).then(({ data }) => data),
  logout: () => api.post('/auth/logout').then(({ data }) => data),
  currentUser: () => api.get('/auth/me').then(({ data }) => data),
  register: (profile) => api.post('/auth/register', profile).then(({ data }) => data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }).then(({ data }) => data),
}
