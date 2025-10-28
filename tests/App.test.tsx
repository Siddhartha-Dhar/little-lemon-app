import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('App Component', () => {
  it('renders the reservation header', () => {
    render(<App />)
    expect(screen.getByText('Little Lemon')).toBeInTheDocument()
  })

  it('starts on the table selection screen', () => {
    render(<App />)
    expect(screen.getByText('Reserve Your Table')).toBeInTheDocument()
    expect(screen.getByText('Book a Table')).toBeInTheDocument()
  })

  it('navigates to customer details screen after table selection', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Click on a time slot
    const timeSlot = screen.getByText('7:00 PM')
    await user.click(timeSlot)

    // Click continue button
    const continueButton = screen.getByText('Find Available Tables')
    await user.click(continueButton)

    // Should now be on customer details screen
    expect(screen.getByText('Your Details')).toBeInTheDocument()
  })
})
