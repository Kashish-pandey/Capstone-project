import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 30000,
  withCredentials: true,
  headers: { Accept: 'application/json' },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message
      || (error.code === 'ECONNABORTED' ? 'The request timed out. Please try again.' : '')
      || (error.response ? `Request failed (${error.response.status}).` : 'The service is unavailable. Check your connection and try again.')
    return Promise.reject(Object.assign(new Error(message), { status: error.response?.status, cause: error }))
  },
)

export default api
