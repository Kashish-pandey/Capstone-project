import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
export const FORCE_DEMO = String(import.meta.env.VITE_FORCE_DEMO || 'false') === 'true'

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

export function normalizeError(error) {
  if (error?.code === 'ECONNABORTED') {
    return { status: 408, code: 'timeout', message: 'The request timed out. Try again, or continue in demo mode.' }
  }
  if (error?.response) {
    const status = error.response.status
    const message =
      error.response.data?.message ||
      error.response.data?.error ||
      `The server responded with status ${status}.`
    return { status, code: error.response.data?.code || 'http_error', message }
  }
  if (error?.request) {
    return {
      status: 0,
      code: 'network',
      message: 'The backend is not reachable. Demonstration data is shown where available.',
    }
  }
  return { status: 0, code: 'unknown', message: error?.message || 'An unexpected error occurred.' }
}

export async function withDemoFallback(requestFn, demoFn) {
  if (FORCE_DEMO) {
    const data = typeof demoFn === 'function' ? await demoFn() : demoFn
    return { data, source: 'demo', apiError: null }
  }

  try {
    const response = await requestFn()
    return { data: response.data, source: 'api', apiError: null }
  } catch (error) {
    const apiError = normalizeError(error)
    const data = typeof demoFn === 'function' ? await demoFn() : demoFn
    return { data, source: 'demo', apiError }
  }
}
