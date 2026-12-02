import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { renderWithProviders } from './test/testUtils'

describe('role-based navigation', () => {
  it('shows learner links and hides admin links for a learner', async () => {
    renderWithProviders(<App />, { route: '/dashboard', role: 'learner' })
    expect(await screen.findByRole('link', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'AI Quiz Studio' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'User Management' })).not.toBeInTheDocument()
  })

  it('shows administrator navigation for a demo admin', async () => {
    renderWithProviders(<App />, { route: '/admin/dashboard', role: 'admin' })
    expect(await screen.findByRole('link', { name: 'Admin Dashboard' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Workforce Analytics' })).toBeInTheDocument()
  })
})
