import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TableSelectionScreen } from '../../components/TableSelectionScreen'

describe('TableSelectionScreen', () => {
  const mockOnContinue = vi.fn()

  it('renders the screen title', () => {
    render(<TableSelectionScreen onContinue={mockOnContinue} />)
    expect(screen.getByText('Reserve Your Table')).toBeInTheDocument()
    expect(screen.getByText('Book a Table')).toBeInTheDocument()
  })

  it('displays all time slot options', () => {
    render(<TableSelectionScreen onContinue={mockOnContinue} />)
    expect(screen.getByText('5:00 PM')).toBeInTheDocument()
    expect(screen.getByText('7:00 PM')).toBeInTheDocument()
    expect(screen.getByText('9:30 PM')).toBeInTheDocument()
  })

  it('allows selecting a time slot', async () => {
    const user = userEvent.setup()
    render(<TableSelectionScreen onContinue={mockOnContinue} />)

    const timeSlot = screen.getByText('7:00 PM')
    await user.click(timeSlot)

    // Check if the button has selected styling
    expect(timeSlot.closest('button')).toHaveClass('bg-[#495E57]')
  })

  it('increments party size', async () => {
    const user = userEvent.setup()
    render(<TableSelectionScreen onContinue={mockOnContinue} />)

    const incrementButton = screen.getAllByRole('button').find(btn => 
      btn.querySelector('svg[class*="lucide-plus"]')
    )
    
    expect(screen.getByText('4 People')).toBeInTheDocument()
    
    if (incrementButton) {
      await user.click(incrementButton)
      expect(screen.getByText('5 People')).toBeInTheDocument()
    }
  })

  it('decrements party size', async () => {
    const user = userEvent.setup()
    render(<TableSelectionScreen onContinue={mockOnContinue} />)

    const decrementButton = screen.getAllByRole('button').find(btn => 
      btn.querySelector('svg[class*="lucide-minus"]')
    )
    
    expect(screen.getByText('4 People')).toBeInTheDocument()
    
    if (decrementButton) {
      await user.click(decrementButton)
      expect(screen.getByText('3 People')).toBeInTheDocument()
    }
  })

  it('allows entering special requests', async () => {
    const user = userEvent.setup()
    render(<TableSelectionScreen onContinue={mockOnContinue} />)

    const textarea = screen.getByPlaceholderText(/Any dietary restrictions/i)
    await user.type(textarea, 'Window seat please')

    expect(textarea).toHaveValue('Window seat please')
  })

  it('calls onContinue with correct data when continue button is clicked', async () => {
    const user = userEvent.setup()
    render(<TableSelectionScreen onContinue={mockOnContinue} />)

    // Select time slot
    const timeSlot = screen.getByText('7:00 PM')
    await user.click(timeSlot)

    // Add special request
    const textarea = screen.getByPlaceholderText(/Any dietary restrictions/i)
    await user.type(textarea, 'Vegetarian')

    // Click continue
    const continueButton = screen.getByText('Find Available Tables')
    await user.click(continueButton)

    expect(mockOnContinue).toHaveBeenCalledWith(
      expect.objectContaining({
        time: '7:00 PM',
        partySize: 4,
        specialRequests: 'Vegetarian',
      })
    )
  })

  it('renders secondary action buttons', () => {
    render(<TableSelectionScreen onContinue={mockOnContinue} />)
    expect(screen.getByText('Back to Menu')).toBeInTheDocument()
    expect(screen.getByText('Call Restaurant')).toBeInTheDocument()
  })
})
