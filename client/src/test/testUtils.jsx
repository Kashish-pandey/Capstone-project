import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { ToastProvider } from '../context/ToastContext'
import { DEMO_ADMIN, DEMO_LEARNER } from '../data/demoUsers'

export function seedDemoUser(role = 'learner') {
  const user = role === 'admin' ? DEMO_ADMIN : DEMO_LEARNER
  sessionStorage.setItem('skillset_demo_session', JSON.stringify(user))
  return user
}

export function renderWithProviders(ui, { route = '/dashboard', role = 'learner' } = {}) {
  seedDemoUser(role)
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <ToastProvider>{ui}</ToastProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}
