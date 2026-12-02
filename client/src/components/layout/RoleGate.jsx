import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function RoleGate({ role, children }) {
  const { user } = useAuth()
  if (role === 'admin' && user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }
  return children
}
