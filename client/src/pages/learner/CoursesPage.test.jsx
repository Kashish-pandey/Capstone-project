import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/testUtils'
import CoursesPage from './CoursesPage'

describe('Course catalogue filters', () => {
  it('filters courses by search', async () => {
    renderWithProviders(<CoursesPage />, { route: '/courses' })
    expect(await screen.findByText(/Python for Official Statistics/)).toBeInTheDocument()
    fireEvent.change(screen.getByPlaceholderText(/Search courses/i), { target: { value: 'cybersecurity' } })
    expect(await screen.findByText(/Cybersecurity Essentials/)).toBeInTheDocument()
    expect(screen.queryByText(/Python for Official Statistics/)).not.toBeInTheDocument()
  })
})
