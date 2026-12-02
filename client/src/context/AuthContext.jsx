import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchCurrentUser, getStoredSession, login as loginRequest, logout as logoutSession } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession())

  useEffect(() => {
    let active = true
    fetchCurrentUser().then((result) => {
      if (active && result.user) setUser(result.user)
      else if (active && result.error) setUser(null)
    })
    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (payload) => {
    const result = await loginRequest(payload)
    if (result.user) setUser(result.user)
    return result
  }, [])

  const logout = useCallback(async () => {
    const result = await logoutSession()
    setUser(null)
    return result
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      isDemo: Boolean(user?.demo),
      login,
      logout,
    }),
    [user, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
