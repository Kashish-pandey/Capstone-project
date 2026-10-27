import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { authService } from '../services/authService'

export default function ProtectedRoute({ children, role }) {
  const location = useLocation()
  const [state, setState] = useState({ loading: true, user: null, error: '' })
  const authRequired = import.meta.env.VITE_AUTH_REQUIRED === 'true'

  useEffect(() => {
    let active = true
    if (!authRequired) {
      setState({ loading: false, user: { role: 'demo' }, error: '' })
      return () => { active = false }
    }
    authService.currentUser()
      .then((user) => { if (active) setState({ loading: false, user, error: '' }) })
      .catch((error) => { if (active) setState({ loading: false, user: null, error: error.message }) })
    return () => { active = false }
  }, [authRequired])

  if (!authRequired) return children
  if (state.loading) return <div className="route-loading" role="status">Checking your session…</div>
  if (!state.user) return <Navigate to="/login" replace state={{ from: location.pathname, message: state.error }} />
  if (role) {
    const roles = (Array.isArray(state.user.roles) ? state.user.roles : [state.user.role]).map((value) => String(value).toLowerCase())
    if (!roles.includes(role) && !roles.includes('admin')) return <Navigate to="/dashboard" replace />
  }
  return children
}
