import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CustomerDetailsScreen } from '../../components/CustomerDetailsScreen'

describe('CustomerDetailsScreen', () => {
  const mockOnConfirm = vi.fn()
  const mockOnBack = vi.fn()

  it('renders the screen title and progress indicator', () => {
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)
    expect(screen.getByText('Your Details')).toBeInTheDocument()
    expect(screen.getByText('Step 2 of 3')).toBeInTheDocument()
  })

  it('renders all form fields', () => {
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)
    
    expect(screen.getByPlaceholderText('Enter your first name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your last name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('your.email@example.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('(555) 123-4567')).toBeInTheDocument()
  })

  it('shows validation error for empty first name', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    const confirmButton = screen.getByText('Confirm Reservation')
    await user.click(confirmButton)

    expect(screen.getByText('First name is required')).toBeInTheDocument()
  })

  it('shows validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    const emailInput = screen.getByPlaceholderText('your.email@example.com')
    await user.type(emailInput, 'invalid-email')

    const confirmButton = screen.getByText('Confirm Reservation')
    await user.click(confirmButton)

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument()
  })

  it('shows validation error for invalid phone', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    const phoneInput = screen.getByPlaceholderText('(555) 123-4567')
    await user.type(phoneInput, '123')

    const confirmButton = screen.getByText('Confirm Reservation')
    await user.click(confirmButton)

    expect(screen.getByText('Please enter a valid phone number')).toBeInTheDocument()
  })

  it('submits form with valid data', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    await user.type(screen.getByPlaceholderText('Enter your first name'), 'Maria')
    await user.type(screen.getByPlaceholderText('Enter your last name'), 'Rodriguez')
    await user.type(screen.getByPlaceholderText('your.email@example.com'), 'maria@example.com')
    await user.type(screen.getByPlaceholderText('(555) 123-4567'), '5551234567')

    const confirmButton = screen.getByText('Confirm Reservation')
    await user.click(confirmButton)

    expect(mockOnConfirm).toHaveBeenCalledWith({
      firstName: 'Maria',
      lastName: 'Rodriguez',
      email: 'maria@example.com',
      phone: '5551234567',
      specialOffers: false,
      reminders: true,
    })
  })

  it('handles checkbox interactions', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    const offersCheckbox = screen.getByLabelText(/Sign up for special offers/i)
    await user.click(offersCheckbox)

    expect(offersCheckbox).toBeChecked()
  })

  it('calls onBack when back button is clicked', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    const backButton = screen.getByText('Back')
    await user.click(backButton)

    expect(mockOnBack).toHaveBeenCalled()
  })

  it('error messages have correct color styling', async () => {
    const user = userEvent.setup()
    render(<CustomerDetailsScreen onConfirm={mockOnConfirm} onBack={mockOnBack} />)

    const confirmButton = screen.getByText('Confirm Reservation')
    await user.click(confirmButton)

    const errorMessage = screen.getByText('First name is required')
    expect(errorMessage).toHaveClass('text-[#EE9972]')
  })
})
