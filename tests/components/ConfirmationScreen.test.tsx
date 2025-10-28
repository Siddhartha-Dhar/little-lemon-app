import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmationScreen } from '../../components/ConfirmationScreen'

describe('ConfirmationScreen', () => {
  const mockReservationData = {
    date: new Date('2024-03-15'),
    time: '7:00 PM',
    partySize: 4,
    firstName: 'Maria',
    lastName: 'Rodriguez',
  }

  const mockOnModify = vi.fn()
  const mockOnNewReservation = vi.fn()

  it('renders confirmation message', () => {
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    expect(screen.getByText('Reservation Confirmed!')).toBeInTheDocument()
  })

  it('displays reservation details correctly', () => {
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    expect(screen.getByText(/Friday, March 15, 2024/i)).toBeInTheDocument()
    expect(screen.getByText('7:00 PM')).toBeInTheDocument()
    expect(screen.getByText('4 People')).toBeInTheDocument()
    expect(screen.getByText('Maria Rodriguez')).toBeInTheDocument()
  })

  it('displays confirmation number', () => {
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    // Check for confirmation number pattern (LLR-YYYY-MMDD-XXX)
    expect(screen.getByText(/LLR-\d{4}-\d{4}-\d{3}/)).toBeInTheDocument()
  })

  it('displays table number', () => {
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    expect(screen.getByText(/#\d+/)).toBeInTheDocument()
  })

  it('renders action buttons', () => {
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    expect(screen.getByText('Add to Calendar')).toBeInTheDocument()
    expect(screen.getByText('Modify Booking')).toBeInTheDocument()
    expect(screen.getByText('Print')).toBeInTheDocument()
  })

  it('calls onModify when modify button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    const modifyButton = screen.getByText('Modify Booking')
    await user.click(modifyButton)

    expect(mockOnModify).toHaveBeenCalled()
  })

  it('calls onNewReservation when new reservation button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    const newReservationButton = screen.getByText('Make Another Reservation')
    await user.click(newReservationButton)

    expect(mockOnNewReservation).toHaveBeenCalled()
  })

  it('displays QR code placeholder', () => {
    const { container } = render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    expect(screen.getByText('Scan for easy check-in')).toBeInTheDocument()
  })

  it('displays contact information', () => {
    render(
      <ConfirmationScreen
        reservationData={mockReservationData}
        onModify={mockOnModify}
        onNewReservation={mockOnNewReservation}
      />
    )

    expect(screen.getByText(/123 Lemon Street/i)).toBeInTheDocument()
    expect(screen.getByText(/\(555\) 123-4567/i)).toBeInTheDocument()
  })
})
