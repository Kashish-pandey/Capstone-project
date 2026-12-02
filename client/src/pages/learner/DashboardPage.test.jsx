import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import DashboardPage from './DashboardPage'
import { renderWithProviders } from '../../test/testUtils'

describe('Learner dashboard', () => {
  it('renders greeting, KPI labels, and demo profile', async () => {
    renderWithProviders(<DashboardPage />)
    expect(await screen.findByTestId('learner-dashboard')).toBeInTheDocument()
    expect(screen.getByText(/Welcome back, Anita Sharma/)).toBeInTheDocument()
    expect(screen.getByText(/Overall competency score/i)).toBeInTheDocument()
    expect(screen.getByText(/Identified skill gaps/i)).toBeInTheDocument()
    expect(screen.getByText(/Courses completed/i)).toBeInTheDocument()
    expect(screen.getByText(/Learning hours/i)).toBeInTheDocument()
    expect(screen.getByText(/Demo learner profile/)).toBeInTheDocument()
  })
})
