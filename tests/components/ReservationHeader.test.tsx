import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ReservationHeader } from '../../components/ReservationHeader'

describe('ReservationHeader', () => {
  it('renders the Little Lemon logo text', () => {
    render(<ReservationHeader />)
    expect(screen.getByText('Little Lemon')).toBeInTheDocument()
  })

  it('renders the call restaurant button', () => {
    render(<ReservationHeader />)
    expect(screen.getByText('Call Restaurant')).toBeInTheDocument()
  })

  it('has correct brand color styling', () => {
    const { container } = render(<ReservationHeader />)
    const header = container.querySelector('header')
    expect(header).toHaveClass('bg-[#495E57]')
  })
})
