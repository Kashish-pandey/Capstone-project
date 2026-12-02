import { fireEvent, screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/testUtils'
import AssessmentAttemptPage from './AssessmentAttemptPage'

describe('Assessment attempt', () => {
  it('selects an answer and navigates next/previous', async () => {
    renderWithProviders(
      <Routes>
        <Route path="/assessments/:id" element={<AssessmentAttemptPage />} />
      </Routes>,
      { route: '/assessments/assess-python-intro' },
    )

    expect(await screen.findByText(/Question 1 of/)).toBeInTheDocument()
    const firstOption = await screen.findByLabelText(/groupby/i)
    fireEvent.click(firstOption)
    expect(firstOption).toBeChecked()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText(/Question 2 of/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(screen.getByText(/Question 1 of/)).toBeInTheDocument()
    expect(screen.getByLabelText(/groupby/i)).toBeChecked()
  })
})
