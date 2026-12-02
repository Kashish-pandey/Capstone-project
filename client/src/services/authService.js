import { DEMO_ADMIN, DEMO_LEARNER } from '../data/demoUsers'
import { api, FORCE_DEMO, normalizeError } from './api'

const SESSION_KEY = 'skillset_demo_session'

export async function login({ email, password, demoRole }) {
  if (demoRole) {
    const user = demoRole === 'admin' ? DEMO_ADMIN : DEMO_LEARNER
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
    return { user, source: 'demo' }
  }

  if (FORCE_DEMO) {
    return {
      error: {
        message: 'Live authentication is disabled while demo mode is enabled. Turn off VITE_FORCE_DEMO to sign in.',
      },
    }
  }

  try {
    const { data } = await api.post('/auth/login', { email, password })
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(data.user))
    sessionStorage.removeItem('skillset_assistant_conversation_id')
    return { user: data.user, source: 'api' }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}

export async function register(payload) {
  if (FORCE_DEMO) {
    return {
      error: {
        message:
          'Public registration is disabled while demo mode is enabled. Set VITE_FORCE_DEMO=false to use learner registration.',
      },
    }
  }
  try {
    const { data } = await api.post('/auth/register', payload)
    return { user: data.user, source: 'api' }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}

export async function requestPasswordReset(email) {
  if (FORCE_DEMO) {
    return {
      error: {
        message: 'Password reset is disabled while demo mode is enabled. No email was sent.',
      },
    }
  }
  try {
    const { data } = await api.post('/auth/forgot-password', { email })
    return { ok: true, data }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}

export async function resetPassword({ token, password }) {
  try {
    const { data } = await api.post('/auth/reset-password', { token, password })
    return { ok: true, data }
  } catch (error) {
    return { error: normalizeError(error) }
  }
}

export async function logout() {
  let error = null
  if (!FORCE_DEMO) {
    try {
      await api.post('/auth/logout')
    } catch (requestError) {
      error = normalizeError(requestError)
    }
  }
  sessionStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem('skillset_access_token')
  sessionStorage.removeItem('skillset_assistant_conversation_id')
  return error ? { error } : { ok: true }
}

export async function fetchCurrentUser() {
  if (FORCE_DEMO) return { user: getStoredSession(), source: 'demo' }
  const stored = getStoredSession()
  if (stored?.demo) return { user: stored, source: 'demo' }
  try {
    const { data } = await api.get('/auth/me')
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(data.user))
    return { user: data.user, source: 'api' }
  } catch (error) {
    sessionStorage.removeItem(SESSION_KEY)
    return { user: null, error: normalizeError(error) }
  }
}

export function getStoredSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
